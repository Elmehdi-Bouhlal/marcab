<script setup lang="ts">
import { ref } from 'vue'
import storyCrewImageUrl from '../../assets/about/about-story-crew.png'
import { useScrollReveal } from '../../composables/useScrollReveal'
import CloudTransition from '../ui/CloudTransition.vue'
import CompanyQuote from '../ui/CompanyQuote.vue'

const content = ref<HTMLElement | null>(null)

useScrollReveal(content, {
  offsetY: 30,
  stagger: 0.09,
  duration: 0.8,
})
</script>

<template>
  <section
    id="our-story"
    data-menu-theme="light"
    aria-labelledby="about-story-title"
    class="relative bg-[#dce7e8] text-[#0d2237]"
  >
    <CloudTransition
      back-color="#7898a8"
      middle-color="#e5eeee"
      front-color="#dce7e8"
    />

    <div
      ref="content"
      class="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-[52px] lg:py-32"
    >
      <div class="lg:col-span-6">
        <p data-reveal class="type-label tracking-[0.18em] text-[#526975] uppercase">
          Our story
        </p>
        <h2
          id="about-story-title"
          data-reveal
          class="type-h2 mt-4 max-w-[620px] text-balance"
        >
          A Moroccan company with an international horizon.
        </h2>
        <CompanyQuote data-reveal class="mt-7" />
        <p data-reveal class="type-paragraph-lg mt-7 max-w-[620px] text-justify text-[#526975] hyphens-auto">
          Founded in 2002 as a subsidiary of the DERHEM Group, MARCAB was created to become a reference operator in the maritime transport of petroleum products. From its Moroccan roots, the company has developed the experience, partnerships, and operational agility required to serve national cabotage and international traffic with the same attention to safety and reliability.
        </p>
        <p data-reveal class="type-paragraph mt-5 max-w-[620px] text-justify text-[#526975] hyphens-auto">
          Today, our work is shaped by a clear purpose: provide dependable logistics solutions to the liquid-bulk value chain while protecting people, cargo, and the marine environment at every stage of the journey.
        </p>
      </div>

      <div data-reveal class="relative lg:col-span-6 lg:pl-8">
        <figure class="group relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
          <img
            :src="storyCrewImageUrl"
            alt="Mooring crew working aboard a vessel at sunset"
            loading="lazy"
            decoding="async"
            class="size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#061828]/58 via-transparent to-transparent" aria-hidden="true" />
          <figcaption class="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-5 text-white">
            <p class="type-paragraph-sm max-w-[250px] text-white/80">
              Experience carried forward by the people who coordinate every voyage.
            </p>
            <span class="type-label shrink-0 tracking-[0.16em] uppercase">Since 2002</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
