<script setup lang="ts">
import { ref } from 'vue'
import operationsTerminalImageUrl from '../../assets/about/about-operations-terminal.png'
import { ABOUT_OPERATION_FACTS, ABOUT_STATS } from '../../constants/about'
import { useScrollReveal } from '../../composables/useScrollReveal'

const content = ref<HTMLElement | null>(null)

useScrollReveal(content, {
  offsetY: 28,
  stagger: 0.08,
  duration: 0.8,
})
</script>

<template>
  <section
    data-menu-theme="dark"
    aria-labelledby="about-operations-title"
    class="bg-[#081827] px-4 py-4 text-white sm:px-6 sm:py-6 lg:px-8 lg:py-8"
  >
    <div
      ref="content"
      class="mx-auto w-full max-w-[1536px] overflow-hidden rounded-[28px] bg-[#0d2237] px-5 py-8 sm:rounded-[36px] sm:px-8 sm:py-10 lg:px-12 lg:py-14 xl:px-16"
    >
      <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-6">
          <p data-reveal class="type-label tracking-[0.18em] text-white/48 uppercase">
            Operational profile
          </p>
          <h2
            id="about-operations-title"
            data-reveal
            class="type-h2 mt-4 max-w-[590px] text-balance text-white"
          >
            Built to keep complex movements clear.
          </h2>

          <div class="mt-10 divide-y divide-white/14 border-y border-white/14">
            <article
              v-for="fact in ABOUT_OPERATION_FACTS"
              :key="fact.eyebrow"
              data-reveal
              class="grid gap-3 py-6 sm:grid-cols-[145px_1fr] sm:gap-6"
            >
              <p class="type-label tracking-[0.13em] text-[#86aebe] uppercase">{{ fact.eyebrow }}</p>
              <div>
                <h3 class="type-h6 text-white">{{ fact.title }}</h3>
                <p class="type-paragraph-sm mt-2 max-w-[420px] text-white/60">{{ fact.description }}</p>
              </div>
            </article>
          </div>
        </div>

        <div data-reveal class="lg:col-span-6">
          <figure class="group relative min-h-[430px] overflow-hidden rounded-[24px] lg:min-h-full">
            <img
              :src="operationsTerminalImageUrl"
              alt="Cargo operations coordinated beside a vessel at sunset"
              loading="lazy"
              decoding="async"
              class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#071727]/78 via-[#071727]/8 to-transparent" aria-hidden="true" />
            <p class="type-paragraph-sm absolute right-6 bottom-6 left-6 max-w-[360px] text-white/78">
              Responsive teams, experienced partners, and rigorous preparation connect each requirement from ship to shore.
            </p>
          </figure>
        </div>
      </div>

      <dl class="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-14">
        <div
          v-for="stat in ABOUT_STATS"
          :key="stat.label"
          data-reveal
          class="rounded-[18px] border border-white/14 bg-white/[0.045] p-5 sm:p-6"
        >
          <dt class="type-label text-white/48">{{ stat.label }}</dt>
          <dd class="type-h4 mt-2 text-white">{{ stat.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
