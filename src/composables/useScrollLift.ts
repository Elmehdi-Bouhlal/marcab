import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import type { ScrollLiftOptions } from '../types/animation'

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(maximum, Math.max(minimum, value))

export const useScrollLift = (
  element: Ref<HTMLElement | null>,
  container: Ref<HTMLElement | null>,
  options: ScrollLiftOptions = {},
) => {
  const {
    initialViewportRatio = 0.11,
    minInitialOffset = 44,
    maxInitialOffset = 108,
    endOffset = -96,
    completionRatio = 0.55,
  } = options

  let frameId: number | null = null
  let motionQuery: MediaQueryList | null = null

  const updatePosition = () => {
    frameId = null

    if (!element.value || !container.value) return

    const initialOffset = clamp(
      window.innerHeight * initialViewportRatio,
      minInitialOffset,
      maxInitialOffset,
    )

    if (motionQuery?.matches) {
      element.value.style.transform = `translate3d(0, ${initialOffset}px, 0)`
      return
    }

    const containerBounds = container.value.getBoundingClientRect()
    const scrolledDistance = Math.max(0, -containerBounds.top)
    const animationDistance = Math.max(1, containerBounds.height * completionRatio)
    const progress = clamp(scrolledDistance / animationDistance, 0, 1)
    const offset = initialOffset + (endOffset - initialOffset) * progress

    element.value.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`
  }

  const scheduleUpdate = () => {
    if (frameId !== null) return

    frameId = window.requestAnimationFrame(updatePosition)
  }

  onMounted(() => {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    element.value?.style.setProperty('will-change', 'transform')

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    motionQuery.addEventListener('change', scheduleUpdate)
    scheduleUpdate()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', scheduleUpdate)
    window.removeEventListener('resize', scheduleUpdate)
    motionQuery?.removeEventListener('change', scheduleUpdate)

    if (frameId !== null) {
      window.cancelAnimationFrame(frameId)
    }

    if (element.value) {
      element.value.style.removeProperty('transform')
      element.value.style.removeProperty('will-change')
    }
  })
}

