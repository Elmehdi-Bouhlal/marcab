<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import type { ContentImagePairItem } from '../../types/content'
import { limitTextLength } from '../../utils/helper.js'

const props = withDefaults(defineProps<ContentImagePairItem>(), {
  reverse: false,
  titleMaxLength: 38,
  descriptionMaxLength: 92,
})

const limitedTitle = computed(() => limitTextLength(props.title, props.titleMaxLength))
const limitedDescription = computed(() =>
  limitTextLength(props.description, props.descriptionMaxLength),
)

const toneClasses = computed(() => ({
  paper: 'bg-[#f8f7f3] text-[#0d2237]',
  navy: 'bg-[#111d2c] text-white',
  mist: 'bg-[#78909b] text-white',
}[props.tone]))

const mutedTextClasses = computed(() =>
  props.tone === 'paper' ? 'text-[#657482]' : 'text-white/66',
)

const linkClasses = computed(() =>
  props.tone === 'paper'
    ? 'text-[#0d2237] decoration-[#0d2237]/35 hover:decoration-[#0d2237]'
    : 'text-white decoration-white/35 hover:decoration-white',
)
</script>

<template>
  <article class="grid min-w-0 grid-cols-2 gap-2 sm:gap-4">
    <figure
      data-reveal
      data-menu-theme="dark"
      class="group relative min-h-[320px] min-w-0 overflow-hidden rounded-[18px] sm:aspect-square sm:min-h-0 sm:rounded-[28px]"
      :class="reverse ? 'order-2' : undefined"
    >
      <img
        :src="imageUrl"
        :alt="imageAlt"
        loading="lazy"
        decoding="async"
        class="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.035]"
      />
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071727]/20 via-transparent to-transparent"
        aria-hidden="true"
      />
    </figure>

    <div
      data-reveal
      :data-menu-theme="tone === 'navy' || tone === 'mist' ? 'dark' : 'light'"
      class="flex min-h-[320px] min-w-0 flex-col rounded-[18px] p-4 sm:aspect-square sm:min-h-0 sm:rounded-[28px] sm:p-6 lg:p-7 xl:p-10"
      :class="[toneClasses, reverse ? 'order-1' : undefined]"
    >
      <p class="type-label tracking-[0.16em] opacity-55 uppercase">{{ id }}</p>
      <h3 class="type-h5 mt-3 max-w-[13rem] text-balance sm:mt-4">{{ limitedTitle }}</h3>

      <div class="mt-auto pt-6 sm:pt-10">
        <p class="type-paragraph-sm max-w-[19rem] text-pretty" :class="mutedTextClasses">
          {{ limitedDescription }}
        </p>

        <a
          :href="href"
          class="type-label mt-4 inline-flex items-center gap-1.5 underline underline-offset-4 transition-[text-decoration-color] duration-200 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-4 sm:mt-6"
          :class="linkClasses"
        >
          Learn more
          <ArrowUpRight :size="14" :stroke-width="1.6" aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
</template>

