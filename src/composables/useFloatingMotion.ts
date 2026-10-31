import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import { gsap } from 'gsap'
import type { FloatingMotionOptions } from '../types/animation'

export const useFloatingMotion = <T extends HTMLElement>(
  element: Ref<T | null>,
  options: FloatingMotionOptions = {},
) => {
  const {
    distanceY = 10,
    rotation = 0.35,
    duration = 4.5,
    delay = 0,
  } = options

  let animation: gsap.core.Tween | null = null
  let motionQuery: MediaQueryList | null = null

  const stopAnimation = () => {
    animation?.kill()
    animation = null

    if (element.value) {
      gsap.set(element.value, { clearProps: 'transform' })
    }
  }

  const syncAnimation = () => {
    stopAnimation()

    if (!element.value || motionQuery?.matches) return

    animation = gsap.to(element.value, {
      y: -distanceY,
      rotation,
      duration,
      delay,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: '50% 50%',
    })
  }

  onMounted(() => {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    motionQuery.addEventListener('change', syncAnimation)
    syncAnimation()
  })

  onBeforeUnmount(() => {
    motionQuery?.removeEventListener('change', syncAnimation)
    stopAnimation()
  })
}
