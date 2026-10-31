<script setup lang="ts">
import { ref } from 'vue'
import { ArrowDown } from '@lucide/vue'
import heroImageUrl from '../../assets/about/about-hero-bow.png'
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

      <div ref="heroContent" class="mt-auto pt-24 pb-16 lg:pb-20">
        <div class="grid items-end gap-10 border-t border-white/28 pt-7 lg:grid-cols-12 lg:gap-12 lg:pt-9">
          <div class="lg:col-span-8">
            <p class="type-label tracking-[0.2em] text-white/70 uppercase">
              About MARCAB · La Marocaine de Cabotage
            </p>
            <h1
              id="about-page-title"
              class="type-h1 mt-5 max-w-[900px] text-balance text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.25)]"
            >
              Rooted in Morocco.
              <span class="block">Ready for every horizon.</span>
            </h1>
          </div>

          <div class="lg:col-span-4 lg:pb-1">
            <p class="type-paragraph-lg max-w-[500px] text-pretty text-white/78">
              Since 2002, MARCAB has combined Moroccan maritime knowledge, experienced teams, and disciplined operations to serve liquid-bulk supply chains at home and abroad.
            </p>

            <AppButton href="#our-story" class="mt-7">
              <ArrowDown :size="20" :stroke-width="1.7" aria-hidden="true" />
              <span>Our story</span>
            </AppButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
