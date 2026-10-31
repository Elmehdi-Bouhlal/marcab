<script setup lang="ts">
import { ref } from 'vue'
import cloudBoatServiceUrl from '../assets/about/cloud-boat-service.webp'
import { useFloatingMotion } from '../composables/useFloatingMotion'
import { useScrollReveal } from '../composables/useScrollReveal'
import CloudTransition from './ui/CloudTransition.vue'
import CompanyQuote from './ui/CompanyQuote.vue'

const content = ref<HTMLElement | null>(null)
const vesselImage = ref<HTMLImageElement | null>(null)

useFloatingMotion(vesselImage)

useScrollReveal(content, {
  offsetY: 32,
  stagger: 0.1,
  duration: 0.8,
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
      class="mx-auto grid w-full max-w-[1600px] items-center gap-10 px-6 pt-8 pb-6 sm:px-10 sm:pt-10 sm:pb-8 lg:grid-cols-12 lg:gap-10 lg:px-[52px] lg:pt-12 lg:pb-8"
    >
      <div class="max-w-[560px] lg:col-span-5">
        <h2
          id="about-title"
          data-reveal
          class="type-h2 text-balance text-[#0d2237]"
        >
          About Us
        </h2>
        <CompanyQuote
          data-reveal
          class="mt-6 sm:mt-8"
        />

        <p
          data-reveal
          class="type-paragraph-lg mt-6 text-justify text-[#526975] hyphens-auto"
        >
          We are a Moroccan maritime company dedicated to dependable coastal shipping and integrated logistics. We connect ports, businesses, and communities across Morocco through carefully coordinated operations that keep goods moving safely, efficiently, and on time. Our approach combines local maritime knowledge with close operational oversight, clear communication, and solutions shaped around the realities of every journey. From planning at the port to delivery along the coast, we work to simplify complex movements, support lasting partnerships, and give every customer confidence that their cargo is managed with care from start to finish.
        </p>
      </div>

      <figure
        data-reveal
        class="flex min-h-[300px] items-center justify-center lg:col-span-7 lg:min-h-[520px] lg:justify-end"
      >
        <img
          ref="vesselImage"
          :src="cloudBoatServiceUrl"
          alt="MARCAB cargo vessel emerging through clouds"
          loading="lazy"
          decoding="async"
          class="h-auto w-full max-w-[780px] object-contain"
        />
      </figure>
    </div>
  </section>
</template>
