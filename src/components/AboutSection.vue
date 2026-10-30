<script setup lang="ts">
import { ref } from 'vue'
import aboutVesselUrl from '../assets/about/about-vessel.webp'
import aboutCrewUrl from '../assets/about/about-crew.webp'
import aboutCargoOperationsUrl from '../assets/about/about-cargo-operations.webp'
import aboutMooringUrl from '../assets/about/about-mooring.webp'
import { useScrollReveal } from '../composables/useScrollReveal'
import type { ContentImagePairItem } from '../types/content'
import CloudTransition from './ui/CloudTransition.vue'
import ContentImagePair from './ui/ContentImagePair.vue'

const content = ref<HTMLElement | null>(null)

const aboutItems: ContentImagePairItem[] = [
  {
    id: '01',
    imageUrl: aboutVesselUrl,
    imageAlt: 'Container vessel sailing at sunset',
    title: 'About MARCAB',
    description: 'MARCAB is a Moroccan maritime company focused on connecting ports, businesses, and communities with confidence.',
    href: '#about',
    tone: 'paper',
  },
  {
    id: '02',
    imageUrl: aboutCrewUrl,
    imageAlt: 'Crew member standing aboard a vessel at sunset',
    title: 'Coastal shipping',
    description: 'Dependable cabotage solutions designed to keep goods moving efficiently along Morocco’s coastline.',
    href: '#services',
    tone: 'navy',
  },
  {
    id: '03',
    imageUrl: aboutCargoOperationsUrl,
    imageAlt: 'Port crew coordinating cargo operations at sunset',
    title: 'Integrated logistics',
    description: 'Coordinated transport solutions built around visibility, efficiency, and carefully managed timing.',
    href: '#services',
    tone: 'mist',
    reverse: true,
  },
  {
    id: '04',
    imageUrl: aboutMooringUrl,
    imageAlt: 'Maritime crew conducting mooring operations aboard a ship',
    title: 'Reliable operations',
    description: 'Experienced people, consistent standards, and operational care support every movement from start to finish.',
    href: '#contact',
    tone: 'paper',
    reverse: true,
  },
]

useScrollReveal(content, {
  offsetY: 28,
  stagger: 0.07,
  duration: 0.75,
})
</script>

<template>
  <section
    id="about"
    aria-labelledby="about-title"
    data-menu-theme="light"
    class="relative z-20 overflow-x-clip bg-transparent text-[#0d2237]"
  >
    <CloudTransition
      data-menu-theme="light"
      back-color="#d5e3e4"
      middle-color="#e6eeee"
      front-color="#dce7e8"
    />

    <div
      ref="content"
      class="mx-auto w-full max-w-[1600px] px-3 pb-5 pt-12 sm:px-5 sm:pb-8 sm:pt-16 lg:px-8 lg:pb-12 lg:pt-20"
    >
      <header class="mb-10 grid gap-6 px-3 sm:mb-14 sm:px-4 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div class="lg:col-span-7">
          <p data-reveal class="type-label tracking-[0.18em] text-[#58707a] uppercase">
            01 — About MARCAB
          </p>
          <h2 id="about-title" data-reveal class="type-h2 mt-3 text-balance text-[#0d2237]">
            Who we are
          </h2>
        </div>

        <p
          data-reveal
          class="type-paragraph-lg max-w-[560px] text-pretty text-[#526975] lg:col-span-5 lg:justify-self-end"
        >
          Moroccan maritime expertise bringing ports, businesses, and communities closer through dependable coastal shipping.
        </p>
      </header>

      <div class="grid gap-3 rounded-[30px] border border-white/55 bg-white/30 p-3 shadow-[0_22px_70px_rgba(8,31,49,0.1)] backdrop-blur-sm sm:gap-4 sm:rounded-[38px] sm:p-4 lg:grid-cols-2">
        <ContentImagePair
          v-for="item in aboutItems"
          :key="item.id"
          v-bind="item"
        />
      </div>
    </div>
  </section>
</template>
