<script setup lang="ts">
import { ref } from 'vue'
import { ShipCargo } from '@lucide/vue'
import cloudBoatServiceUrl from '../assets/about/cloud-boat-service.webp'
import { useScrollReveal } from '../composables/useScrollReveal'
import CloudTransition from './ui/CloudTransition.vue'

const content = ref<HTMLElement | null>(null)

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
        <div
          data-reveal
          class="mt-6 flex max-w-[360px] items-start gap-4 text-[#0d2237] sm:mt-8 sm:gap-5"
        >
          <span
            aria-hidden="true"
            class="font-serif text-[72px] leading-[0.78]"
          >
            “
          </span>

          <div class="min-w-0 flex-1 pt-1">
            <span aria-hidden="true" class="flex items-center">
              <span class="h-px flex-1 bg-[#0d2237]/45" />
              <span class="size-1.5 rounded-full bg-[#0d2237]" />
            </span>
            <div class="mt-4 flex items-center gap-3">
              <ShipCargo :size="32" :stroke-width="1.35" aria-hidden="true" />
              <p class="type-h3 text-left">MARCAB</p>
            </div>
          </div>
        </div>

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
