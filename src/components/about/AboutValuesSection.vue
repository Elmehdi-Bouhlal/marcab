<script setup lang="ts">
import { ref, type Component } from 'vue'
import { ArrowUpRight, BadgeCheck, Leaf, LifeBuoy } from '@lucide/vue'
import { ABOUT_VALUES } from '../../constants/about'
import { useScrollReveal } from '../../composables/useScrollReveal'
import type { AboutValueIcon } from '../../types/about'

const VALUE_ICONS: Record<AboutValueIcon, Component> = {
  environment: Leaf,
  safety: LifeBuoy,
  quality: BadgeCheck,
}

const content = ref<HTMLElement | null>(null)

useScrollReveal(content, {
  offsetY: 26,
  stagger: 0.08,
  duration: 0.8,
})
</script>

<template>
  <section
    data-menu-theme="light"
    aria-labelledby="about-values-title"
    class="bg-[#dce7e8] text-[#0d2237]"
  >
    <div
      ref="content"
      class="mx-auto w-full max-w-[1600px] px-6 pt-4 pb-20 sm:px-10 sm:pb-24 lg:px-[52px] lg:pb-32"
    >
      <div class="grid gap-8 border-t border-[#0d2237]/16 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16">
        <div class="lg:col-span-4">
          <p data-reveal class="type-label tracking-[0.18em] text-[#526975] uppercase">
            Our values charter
          </p>
          <h2
            id="about-values-title"
            data-reveal
            class="type-h2 mt-4 max-w-[420px] text-balance"
          >
            The principles that keep us on course.
          </h2>
          <RouterLink
            data-reveal
            to="/#contact"
            class="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-[#0d2237] px-6 py-3.5 text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d2237]"
          >
            Talk to our team
            <ArrowUpRight :size="18" :stroke-width="1.6" aria-hidden="true" />
          </RouterLink>
        </div>

        <div class="grid gap-4 md:grid-cols-3 lg:col-span-8">
          <article
            v-for="(value, index) in ABOUT_VALUES"
            :key="value.id"
            data-reveal
            class="flex min-h-[380px] flex-col rounded-[24px] border border-white/60 p-6 sm:p-7"
            :class="index === 1 ? 'bg-[#0d2237] text-white' : 'bg-white/48 text-[#0d2237]'"
          >
            <div class="flex items-center justify-between">
              <p class="type-label tracking-[0.14em] opacity-55">{{ value.id }}</p>
              <component
                :is="VALUE_ICONS[value.icon]"
                :size="26"
                :stroke-width="1.4"
                aria-hidden="true"
              />
            </div>

            <h3 class="type-h5 mt-10 max-w-[220px]">{{ value.title }}</h3>
            <p class="type-paragraph-sm mt-4" :class="index === 1 ? 'text-white/62' : 'text-[#526975]'">
              {{ value.description }}
            </p>

            <ul class="mt-auto flex flex-wrap gap-2 pt-8" :aria-label="`${value.title} principles`">
              <li
                v-for="keyword in value.keywords"
                :key="keyword"
                class="type-label rounded-full border px-3 py-1.5"
                :class="index === 1 ? 'border-white/20 text-white/72' : 'border-[#0d2237]/14 text-[#526975]'"
              >
                {{ keyword }}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
