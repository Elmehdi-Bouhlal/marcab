import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import { gsap } from 'gsap'
import type { ScrollRevealOptions } from '../types/animation'

export const useScrollReveal = (
  container: Ref<HTMLElement | null>,
  options: ScrollRevealOptions = {},
) => {
  const {
    selector = '[data-reveal]',
    offsetY = 48,
    stagger = 0.12,
    duration = 0.8,
    threshold = 0.18,
  } = options

  let observer: IntersectionObserver | null = null
  let revealAnimation: gsap.core.Tween | null = null

  onMounted(() => {
    const root = container.value

    if (!root) return

    const elements = Array.from(root.querySelectorAll<HTMLElement>(selector))

    if (!elements.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    gsap.set(elements, { autoAlpha: 0, y: offsetY })

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return

        revealAnimation = gsap.to(elements, {
          autoAlpha: 1,
          y: 0,
          duration,
          stagger,
          ease: 'power3.out',
          clearProps: 'opacity,visibility,transform',
        })

        observer?.disconnect()
      },
      { threshold },
    )

    observer.observe(root)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    revealAnimation?.kill()
  })
}
