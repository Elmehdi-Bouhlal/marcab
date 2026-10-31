<script setup lang="ts">
import { ref } from 'vue'
import standardsCrewImageUrl from '../../assets/about/about-standards-crew.png'
import { ABOUT_STANDARDS } from '../../constants/about'
import { useScrollReveal } from '../../composables/useScrollReveal'

const content = ref<HTMLElement | null>(null)

useScrollReveal(content, {
  offsetY: 26,
  stagger: 0.08,
  duration: 0.8,
})
</script>

<template>
  <section
    ref="content"
    data-menu-theme="light"
    aria-labelledby="about-standards-title"
    class="bg-[#dce7e8] px-4 py-20 text-[#0d2237] sm:px-6 sm:py-24 lg:px-8 lg:py-28"
  >
    <div class="mx-auto w-full max-w-[1536px]">
      <div
        data-reveal
        data-menu-theme="dark"
        class="relative isolate min-h-[660px] overflow-hidden rounded-[28px] sm:min-h-[620px] sm:rounded-[36px] lg:min-h-[680px]"
      >
        <img
          :src="standardsCrewImageUrl"
          alt="MARCAB crew members working aboard a vessel"
          loading="lazy"
          decoding="async"
          class="absolute inset-0 -z-20 size-full object-cover"
        />
        <div
          class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,18,31,0.88)_0%,rgba(3,18,31,0.58)_48%,rgba(3,18,31,0.18)_100%)]"
          aria-hidden="true"
        />

        <div class="flex min-h-[inherit] flex-col justify-between p-6 text-white sm:p-10 lg:p-14">
          <div>
            <p data-reveal class="type-label tracking-[0.18em] text-white/58 uppercase">
              Standards in action
            </p>
            <h2
              id="about-standards-title"
              data-reveal
              class="type-h2 mt-4 max-w-[680px] text-balance text-white"
            >
              Safety, quality, and environmental care belong in every decision.
            </h2>
            <p data-reveal class="type-paragraph-lg mt-6 max-w-[610px] text-pretty text-white/72">
              Our technical and crewing departments maintain continuous attention to legal, regulatory, and customer requirements, while our vessels are classed by recognized IACS member societies.
            </p>
          </div>

          <dl class="mt-16 grid gap-3 sm:grid-cols-3 lg:max-w-[900px]">
            <div
              v-for="standard in ABOUT_STANDARDS"
              :key="standard.name"
              data-reveal
              class="rounded-[18px] border border-white/28 bg-[#071727]/38 p-5 backdrop-blur-md"
            >
              <dt class="type-h4 text-white">{{ standard.name }}</dt>
              <dd class="type-paragraph-sm mt-2 text-white/66">{{ standard.description }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
