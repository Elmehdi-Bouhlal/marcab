<script setup lang="ts">
import { ref } from 'vue'
import { TRUSTED_PARTNERS } from '../constants/trustedPartners'
import { useScrollReveal } from '../composables/useScrollReveal'

const content = ref<HTMLElement | null>(null)

useScrollReveal(content, {
  offsetY: 24,
  stagger: 0.08,
  duration: 0.75,
})
</script>

<template>
  <section
    id="trusted-by"
    data-menu-theme="light"
    aria-labelledby="trusted-by-title"
    class="relative z-20 overflow-x-clip bg-transparent text-[#0d2237]"
  >
    <div
      ref="content"
      class="mx-auto w-full max-w-[1600px] px-6 py-8 sm:px-10 sm:py-10 lg:px-[52px] lg:py-12"
    >
      <header class="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2
          id="trusted-by-title"
          data-reveal
          class="type-h2 text-balance lg:col-span-5"
        >
          Trusted By
        </h2>
        <p
          data-reveal
          class="type-paragraph-lg max-w-[620px] text-pretty text-[#526975] lg:col-span-7 lg:justify-self-end"
        >
          Long-standing relationships with respected energy and maritime companies reflect the confidence placed in MARCAB’s expertise, coordination, and operational standards.
        </p>
      </header>

      <div data-reveal class="mt-8 sm:mt-10">
        <UMarquee
          :repeat="3"
          pause-on-hover
          aria-label="Companies that trust MARCAB"
          class="trusted-by-marquee py-2"
        >
          <figure
            v-for="partner in TRUSTED_PARTNERS"
            :key="partner.name"
            class="mx-2 flex h-28 w-52 shrink-0 items-center justify-center rounded-[18px] border border-white/65 bg-white/45 px-7 py-5 shadow-[0_14px_38px_rgba(8,31,49,0.07)] backdrop-blur-sm sm:mx-3 sm:h-32 sm:w-60"
          >
            <img
              :src="partner.imageUrl"
              :alt="partner.imageAlt"
              loading="lazy"
              decoding="async"
              class="max-h-16 w-auto max-w-full object-contain sm:max-h-20"
            />
          </figure>
        </UMarquee>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trusted-by-marquee {
  -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}
</style>
