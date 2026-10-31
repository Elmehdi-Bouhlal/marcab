<script setup lang="ts">
import { ref } from 'vue'
import { ArrowDown } from '@lucide/vue'
import heroImageUrl from '../../assets/about/about-hero-maritime.png'
import { ABOUT_STATS } from '../../constants/about'
import { useScrollLift } from '../../composables/useScrollLift'
import SiteNavigation from '../SiteNavigation.vue'
import AppButton from '../ui/AppButton.vue'

const hero = ref<HTMLElement | null>(null)
const heroContent = ref<HTMLElement | null>(null)

useScrollLift(heroContent, hero, {
  initialViewportRatio: 0,
  minInitialOffset: 0,
  maxInitialOffset: 0,
  endOffset: -120,
  completionRatio: 0.65,
})
</script>

<template>
  <section
    ref="hero"
    id="about-page"
    data-menu-theme="dark"
    aria-labelledby="about-page-title"
    class="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#071727] bg-cover bg-center text-white"
    :style="{ backgroundImage: `url(${heroImageUrl})` }"
  >
    <div
      class="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,18,34,0.55)_0%,rgba(2,18,34,0.12)_38%,rgba(2,15,28,0.82)_100%)]"
      aria-hidden="true"
    />

    <div class="mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col px-6 py-7 sm:px-10 sm:py-9 lg:px-[52px] lg:py-[39px]">
      <SiteNavigation />

      <div
        ref="heroContent"
        class="mt-auto grid items-end gap-10 pt-24 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-20"
      >
        <div class="lg:col-span-7">
          <p class="type-label tracking-[0.2em] text-white/70 uppercase">
            Moroccan shipowner · Since 2002
          </p>
          <h1
            id="about-page-title"
            class="type-h1 mt-5 max-w-[820px] text-balance text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.25)]"
          >
            Maritime experience,
            <span class="block">built on trust.</span>
          </h1>
          <p class="type-paragraph-lg mt-6 max-w-[660px] text-pretty text-white/80">
            MARCAB connects Morocco to regional and international markets through disciplined maritime transport, experienced people, and a modern fleet dedicated to liquid-bulk cargo.
          </p>

          <AppButton href="#our-story" class="mt-8">
            <ArrowDown :size="20" :stroke-width="1.7" aria-hidden="true" />
            <span>Discover</span>
          </AppButton>
        </div>

        <dl class="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:self-end">
          <div
            v-for="stat in ABOUT_STATS"
            :key="stat.label"
            class="rounded-[18px] border border-white/28 bg-white/10 p-5 backdrop-blur-md"
          >
            <dt class="type-label text-white/58">{{ stat.label }}</dt>
            <dd class="type-h4 mt-2 text-white">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
