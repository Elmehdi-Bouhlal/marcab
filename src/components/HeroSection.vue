<script setup lang="ts">
import { ref } from 'vue'
import { Compass, MessageCircle } from '@lucide/vue'
import heroImageUrl from '../assets/hero.webp'
import { useScrollLift } from '../composables/useScrollLift'
import AppButton from './ui/AppButton.vue'
import ScrollDownButton from './ui/ScrollDownButton.vue'
import FullscreenNavigation from './FullscreenNavigation.vue'
import HeroHeader from './HeroHeader.vue'

const isMenuOpen = ref(false)
const heroSection = ref<HTMLElement | null>(null)
const heroContent = ref<HTMLElement | null>(null)

useScrollLift(heroContent, heroSection, {
  initialViewportRatio: 0,
  minInitialOffset: 0,
  maxInitialOffset: 0,
  endOffset: -180,
  completionRatio: 0.58,
})

const handleMenuToggle = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <section
    ref="heroSection"
    id="home"
    data-menu-theme="dark"
    class="relative isolate flex min-h-[100svh] overflow-hidden bg-cover bg-center text-white"
    :style="{ backgroundImage: `url(${heroImageUrl})` }"
    aria-labelledby="hero-title"
  >
    <div
      class="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,20,39,0.3)_0%,rgba(2,18,34,0.08)_34%,rgba(3,15,29,0.52)_100%)]"
      aria-hidden="true"
    />

    <div class="mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col px-6 py-7 sm:px-10 sm:py-9 lg:px-[52px] lg:py-[39px]">
      <HeroHeader :is-menu-open="isMenuOpen" @menu-click="handleMenuToggle" />

      <div class="flex flex-1 items-end justify-center pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20">
        <div ref="heroContent" class="mx-auto flex w-full max-w-[850px] flex-col items-center text-center">
          <h1 id="hero-title" class="type-h1 text-balance text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.2)]">
            Moving Morocco forward
            <span class="block">with trusted cabotage</span>
          </h1>

          <p class="type-paragraph-lg mt-5 max-w-[720px] text-pretty text-white/95 sm:mt-6">
            Reliable coastal shipping and logistics solutions designed<br class="hidden md:block" />
            to move goods efficiently, safely, and on time.
          </p>

          <div class="mt-9 flex w-full max-w-[500px] flex-col justify-center gap-4 sm:w-auto sm:max-w-none sm:flex-row sm:gap-5">
            <AppButton href="#services">
              <Compass :size="20" :stroke-width="1.7" aria-hidden="true" />
              <span>Explore</span>
            </AppButton>
            <AppButton href="#contact" variant="secondary">
              <MessageCircle :size="20" :stroke-width="1.7" aria-hidden="true" />
              <span>Contact</span>
            </AppButton>
          </div>
        </div>
      </div>

      <div class="absolute inset-x-0 bottom-5 z-10 flex justify-center sm:bottom-7">
        <ScrollDownButton />
      </div>
    </div>

    <FullscreenNavigation v-model="isMenuOpen" />
  </section>
</template>
