<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch, type ComponentPublicInstance } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import ravenVideoUrl from '../assets/raven-menu-alpha.webm'
import ravenFallbackUrl from '../assets/raven-menu-fallback.png'
import { MAIN_NAVIGATION } from '../constants/navigation'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const router = useRouter()

const overlay = ref<HTMLElement | null>(null)
const ravenLayer = ref<HTMLElement | null>(null)
const navFrame = ref<HTMLElement | null>(null)
const ravenVideo = ref<HTMLVideoElement | null>(null)
const navLinks = ref<HTMLElement[]>([])
const isRendered = ref(false)
const isVideoReady = ref(false)
const supportsAnimatedRaven = ref(true)
const prefersReducedMotion = ref(false)
const activeHref = ref('/#home')

let animation: gsap.core.Timeline | null = null
let motionQuery: MediaQueryList | null = null
let previouslyFocused: HTMLElement | null = null
let previousBodyOverflow = ''
let previousBodyPaddingRight = ''
let appWasInert = false
let pendingNavigationHref: string | null = null

const setNavLinkRef = (element: unknown, index: number) => {
  const linkElement = element instanceof HTMLElement
    ? element
    : (element as ComponentPublicInstance | null)?.$el

  if (linkElement instanceof HTMLElement) {
    navLinks.value[index] = linkElement
  }
}

const syncActiveHref = () => {
  activeHref.value = window.location.pathname === '/about'
    ? '/about'
    : `/${window.location.hash || '#home'}`
}

const focusMenuToggle = () => {
  document.querySelector<HTMLButtonElement>('#navigation-toggle')?.focus({ preventScroll: true })
}

const setPageInteraction = (menuIsOpen: boolean) => {
  const appRoot = document.querySelector<HTMLElement>('#app')

  if (menuIsOpen) {
    previouslyFocused = document.activeElement as HTMLElement | null
    previousBodyOverflow = document.body.style.overflow
    previousBodyPaddingRight = document.body.style.paddingRight
    appWasInert = appRoot?.hasAttribute('inert') ?? false

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    appRoot?.setAttribute('inert', '')
    return
  }

  document.body.style.overflow = previousBodyOverflow
  document.body.style.paddingRight = previousBodyPaddingRight

  if (!appWasInert) {
    appRoot?.removeAttribute('inert')
  }
}

const playRaven = () => {
  if (prefersReducedMotion.value || !supportsAnimatedRaven.value) {
    ravenVideo.value?.pause()
    return
  }

  void ravenVideo.value?.play().catch(() => {
    isVideoReady.value = false
  })
}

const finishClosing = () => {
  const navigationHref = pendingNavigationHref
  pendingNavigationHref = null

  ravenVideo.value?.pause()
  isRendered.value = false
  setPageInteraction(false)
  previouslyFocused?.focus({ preventScroll: true })

  if (navigationHref) {
    void router.push(navigationHref)
  }
}

const openMenu = async () => {
  animation?.kill()
  isRendered.value = true
  setPageInteraction(true)
  await nextTick()

  const links = navLinks.value.filter(Boolean)

  if (!overlay.value || !ravenLayer.value || !navFrame.value) return

  playRaven()

  if (prefersReducedMotion.value) {
    gsap.set(overlay.value, { autoAlpha: 1 })
    gsap.set(ravenLayer.value, { xPercent: 0, yPercent: -50 })
    gsap.set(navFrame.value, { autoAlpha: 1 })
    gsap.set(links, { autoAlpha: 1, y: 0 })
    focusMenuToggle()
    return
  }

  gsap.set(overlay.value, { autoAlpha: 0 })
  gsap.set(ravenLayer.value, { xPercent: 112, yPercent: -50 })
  gsap.set(navFrame.value, { autoAlpha: 0 })
  gsap.set(links, { autoAlpha: 0, y: 14 })

  animation = gsap
    .timeline()
    .to(overlay.value, { autoAlpha: 1, duration: 0.2, ease: 'none' }, 0)
    .to(ravenLayer.value, { xPercent: 0, duration: 1, ease: 'power3.out' }, 0)
    .to(navFrame.value, { autoAlpha: 1, duration: 0.25, ease: 'power1.out' }, 0.62)
    .to(
      links,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.32,
        stagger: 0.055,
        ease: 'power2.out',
      },
      0.65,
    )
    .call(focusMenuToggle, [], 0.15)
}

const closeMenu = () => {
  if (!isRendered.value) return

  animation?.kill()

  const links = navLinks.value.filter(Boolean)

  if (!overlay.value || !ravenLayer.value || !navFrame.value || prefersReducedMotion.value) {
    finishClosing()
    return
  }

  animation = gsap
    .timeline({ onComplete: finishClosing })
    .to(links, {
      autoAlpha: 0,
      y: -8,
      duration: 0.22,
      stagger: 0.025,
      ease: 'power1.in',
    })
    .to(navFrame.value, { autoAlpha: 0, duration: 0.18, ease: 'none' }, 0.12)
    .to(ravenLayer.value, { xPercent: 112, duration: 0.78, ease: 'power2.in' }, 0.12)
    .to(overlay.value, { autoAlpha: 0, duration: 0.25, ease: 'none' }, 0.65)
}

const requestClose = () => {
  emit('update:modelValue', false)
}

const handleVideoReady = () => {
  isVideoReady.value = true

  if (props.modelValue) {
    playRaven()
  }
}

const handleNavigation = (event: MouseEvent, href: string) => {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }

  event.preventDefault()
  activeHref.value = href
  pendingNavigationHref = href
  requestClose()
}

const handleKeydown = (event: KeyboardEvent) => {
  if (!props.modelValue) return

  if (event.key === 'Escape') {
    event.preventDefault()
    requestClose()
    return
  }

  if (event.key !== 'Tab' || !overlay.value) return

  const menuToggle = document.querySelector<HTMLButtonElement>('#navigation-toggle')
  const overlayFocusable = Array.from(
    overlay.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((element) => !element.hasAttribute('disabled'))
  const focusable = menuToggle ? [menuToggle, ...overlayFocusable] : overlayFocusable

  if (!focusable.length) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

const handleMotionPreference = (event: MediaQueryListEvent) => {
  prefersReducedMotion.value = event.matches

  if (event.matches) {
    ravenVideo.value?.pause()
  } else if (props.modelValue) {
    playRaven()
  }
}

watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      void openMenu()
    } else {
      closeMenu()
    }
  },
)

onMounted(() => {
  syncActiveHref()
  window.addEventListener('hashchange', syncActiveHref)
  window.addEventListener('popstate', syncActiveHref)
  window.addEventListener('keydown', handleKeydown)

  const userAgent = navigator.userAgent
  const isIos = /iPad|iPhone|iPod/.test(userAgent) ||
    (userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)
  const isSafari = userAgent.includes('Safari') &&
    !/Chrome|Chromium|CriOS|Edg|OPR|FxiOS/.test(userAgent)

  supportsAnimatedRaven.value = !isIos && !isSafari

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  prefersReducedMotion.value = motionQuery.matches
  motionQuery.addEventListener('change', handleMotionPreference)
})

onBeforeUnmount(() => {
  animation?.kill()
  ravenVideo.value?.pause()
  window.removeEventListener('hashchange', syncActiveHref)
  window.removeEventListener('popstate', syncActiveHref)
  window.removeEventListener('keydown', handleKeydown)
  motionQuery?.removeEventListener('change', handleMotionPreference)

  if (isRendered.value) {
    setPageInteraction(false)
  }
})
</script>

<template>
  <Teleport to="body">
    <div
      v-show="isRendered"
      id="main-navigation"
      ref="overlay"
      class="navigation-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="navigation-title"
      @click.self="requestClose"
    >
      <h2 id="navigation-title" class="sr-only">Main navigation</h2>

      <div ref="ravenLayer" class="raven-layer" aria-hidden="true">
        <img
          :src="ravenFallbackUrl"
          alt=""
          class="raven-media raven-fallback"
          :class="{ 'is-hidden': isVideoReady && supportsAnimatedRaven && !prefersReducedMotion }"
        />
        <video
          v-if="supportsAnimatedRaven"
          ref="ravenVideo"
          class="raven-media raven-video"
          :class="{ 'is-visible': isVideoReady && !prefersReducedMotion }"
          :poster="ravenFallbackUrl"
          muted
          loop
          playsinline
          preload="metadata"
          disablepictureinpicture
          @canplay="handleVideoReady"
          @error="supportsAnimatedRaven = false"
        >
          <source :src="ravenVideoUrl" type="video/webm; codecs=vp9" />
        </video>
      </div>

      <nav ref="navFrame" class="raven-navigation" aria-label="Primary navigation">
        <RouterLink
          v-for="(item, index) in MAIN_NAVIGATION"
          :key="item.href"
          :to="item.href"
          custom
          v-slot="{ href }"
        >
          <a
            :ref="(element) => setNavLinkRef(element, index)"
            :href="href"
            class="raven-navigation__link"
            :class="{ 'is-active': activeHref === item.href }"
            :aria-current="activeHref === item.href ? 'page' : undefined"
            @click="handleNavigation($event, item.href)"
          >
            <span class="raven-navigation__number">{{ item.number }}</span>
            <span class="raven-navigation__label">{{ item.label }}</span>
          </a>
        </RouterLink>
      </nav>
    </div>
  </Teleport>
</template>

<style scoped>
.navigation-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  overflow: hidden;
  background: rgba(1, 10, 18, 0.22);
  backdrop-filter: blur(1.5px);
  visibility: hidden;
}

.raven-navigation__link:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 4px;
}

.raven-layer {
  position: absolute;
  top: 50%;
  left: 0;
  z-index: 10;
  width: 108vw;
  aspect-ratio: 16 / 9;
  pointer-events: none;
  will-change: transform;
}

.raven-media {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 1;
  transition: opacity 160ms linear;
}

.raven-fallback.is-hidden {
  opacity: 0;
}

.raven-video {
  opacity: 0;
}

.raven-video.is-visible {
  opacity: 1;
}

.raven-navigation {
  position: absolute;
  top: 49%;
  right: 8vw;
  left: 5vw;
  z-index: 20;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  border-top: 1px solid rgba(255, 255, 255, 0.42);
  border-bottom: 1px solid rgba(255, 255, 255, 0.42);
  transform: translateY(-50%);
}

.raven-navigation__link {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 94px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 18px 7px 16px;
  color: #fff;
  text-align: center;
  text-decoration: none;
}

.raven-navigation__link + .raven-navigation__link {
  border-left: 1px solid rgba(255, 255, 255, 0.26);
}

.raven-navigation__link::after {
  position: absolute;
  right: 18%;
  bottom: -1px;
  left: 18%;
  height: 2px;
  background: #fff;
  content: '';
  opacity: 0;
  transform: scaleX(0.25);
  transition: opacity 180ms ease, transform 220ms ease;
}

.raven-navigation__number {
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.18em;
  opacity: 0.7;
  transition: opacity 180ms ease;
}

.raven-navigation__label {
  overflow: hidden;
  max-width: 100%;
  font-family: var(--font-serif);
  font-size: clamp(17px, 1.55vw, 26px);
  font-weight: 400;
  line-height: 1.05;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: transform 220ms ease;
}

.raven-navigation__link:hover .raven-navigation__label,
.raven-navigation__link.is-active .raven-navigation__label {
  transform: translateY(-2px);
}

.raven-navigation__link:hover .raven-navigation__number,
.raven-navigation__link.is-active .raven-navigation__number {
  opacity: 1;
}

.raven-navigation__link:hover::after,
.raven-navigation__link.is-active::after {
  opacity: 1;
  transform: scaleX(1);
}

@media (max-width: 1023px) {
  .raven-layer {
    width: 150vw;
  }

  .raven-navigation {
    right: 5vw;
    left: 4vw;
  }

  .raven-navigation__label {
    font-size: clamp(16px, 2vw, 21px);
  }
}

@media (max-width: 767px) {
  .navigation-overlay {
    background: rgba(1, 10, 18, 0.32);
  }

  .raven-layer {
    width: 238vw;
  }

  .raven-navigation {
    top: 51%;
    right: 18vw;
    left: 20px;
    display: flex;
    max-height: calc(100svh - 150px);
    flex-direction: column;
    overflow-y: auto;
    border-color: rgba(255, 255, 255, 0.38);
    scrollbar-width: none;
  }

  .raven-navigation::-webkit-scrollbar {
    display: none;
  }

  .raven-navigation__link {
    min-height: 58px;
    flex: 0 0 auto;
    align-items: flex-start;
    gap: 1px;
    padding: 8px 16px 8px 18px;
    text-align: left;
  }

  .raven-navigation__link + .raven-navigation__link {
    border-top: 1px solid rgba(255, 255, 255, 0.22);
    border-left: 0;
  }

  .raven-navigation__link::after {
    top: 18%;
    right: auto;
    bottom: 18%;
    left: -1px;
    width: 2px;
    height: auto;
    transform: scaleY(0.25);
  }

  .raven-navigation__number {
    font-size: 9px;
  }

  .raven-navigation__label {
    font-size: clamp(21px, 7vw, 28px);
    overflow: visible;
    text-overflow: clip;
  }

  .raven-navigation__link:hover::after,
  .raven-navigation__link.is-active::after {
    transform: scaleY(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .raven-media,
  .raven-navigation__label,
  .raven-navigation__number,
  .raven-navigation__link::after {
    transition: none;
  }
}
</style>
