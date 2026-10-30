import { nextTick, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import type { SurfaceTheme } from '../types/theme'

interface SurfaceThemeOptions {
  fallback?: SurfaceTheme
  surfaceSelector?: string
}

const isSurfaceTheme = (value: string | undefined): value is SurfaceTheme =>
  value === 'dark' || value === 'light'

export const useSurfaceTheme = (
  probe: Ref<HTMLElement | null>,
  options: SurfaceThemeOptions = {},
) => {
  const {
    fallback = 'dark',
    surfaceSelector = '[data-menu-theme]',
  } = options

  const theme = ref<SurfaceTheme>(fallback)

  let observer: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null
  let resizeFrame: number | null = null

  const resolveThemeAtProbe = () => {
    if (!probe.value) return

    const bounds = probe.value.getBoundingClientRect()
    const x = Math.min(window.innerWidth - 1, Math.max(0, bounds.left + bounds.width / 2))
    const y = Math.min(window.innerHeight - 1, Math.max(0, bounds.top + bounds.height / 2))

    const surface = document
      .elementsFromPoint(x, y)
      .map((element) => element.closest<HTMLElement>(surfaceSelector))
      .find((element): element is HTMLElement => Boolean(element))

    const nextTheme = surface?.dataset.menuTheme

    if (isSurfaceTheme(nextTheme)) {
      theme.value = nextTheme
    }
  }

  const createObserver = () => {
    observer?.disconnect()

    if (!probe.value) return

    const bounds = probe.value.getBoundingClientRect()
    const probeY = Math.round(bounds.top + bounds.height / 2)
    const bottomMargin = Math.max(0, window.innerHeight - probeY - 1)

    observer = new IntersectionObserver(resolveThemeAtProbe, {
      root: null,
      rootMargin: `-${probeY}px 0px -${bottomMargin}px 0px`,
      threshold: 0,
    })

    document.querySelectorAll<HTMLElement>(surfaceSelector).forEach((surface) => {
      observer?.observe(surface)
    })

    resolveThemeAtProbe()
  }

  const scheduleObserverRefresh = () => {
    if (resizeFrame !== null) {
      window.cancelAnimationFrame(resizeFrame)
    }

    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = null
      createObserver()
    })
  }

  onMounted(async () => {
    await nextTick()
    createObserver()
    mutationObserver = new MutationObserver(scheduleObserverRefresh)
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-menu-theme'],
    })
    window.addEventListener('resize', scheduleObserverRefresh, { passive: true })
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    mutationObserver?.disconnect()
    window.removeEventListener('resize', scheduleObserverRefresh)

    if (resizeFrame !== null) {
      window.cancelAnimationFrame(resizeFrame)
    }
  })

  return { theme }
}

