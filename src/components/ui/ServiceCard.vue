<script setup lang="ts">
import { computed } from 'vue'
import { Anchor, ArrowRight, Boxes, Route, Ship } from '@lucide/vue'
import type { ServiceItem } from '../../types/service'
import { limitTextLength } from '../../utils/helper.js'

const props = withDefaults(
  defineProps<{
    service: ServiceItem
    featured?: boolean
  }>(),
  {
    featured: false,
  },
)

const emit = defineEmits<{
  select: [serviceId: string]
}>()

const toneClasses = computed(() => ({
  mist: 'bg-[#dce8e8] text-[#0d2237]',
  navy: 'bg-[#111d2c] text-white',
  warm: 'bg-[#e79a76] text-[#1c2530]',
  sage: 'bg-[#cbd8c5] text-[#15251f]',
}[props.service.tone]))

const supportingTextClasses = computed(() => ({
  mist: 'text-[#0d2237]/65',
  navy: 'text-white/66',
  warm: 'text-[#1c2530]/65',
  sage: 'text-[#15251f]/65',
}[props.service.tone]))

const iconComponent = computed(() => ({
  ship: Ship,
  logistics: Boxes,
  port: Anchor,
  route: Route,
}[props.service.visual]))

const surfaceTheme = computed(() => props.service.tone === 'navy' ? 'dark' : 'light')
const limitedTitle = computed(() => limitTextLength(props.service.title, props.featured ? 68 : 42))
const limitedDescription = computed(() => limitTextLength(props.service.description, 170))

const handleClick = () => {
  if (!props.featured) {
    emit('select', props.service.id)
  }
}
</script>

<template>
  <component
    :is="featured ? 'a' : 'button'"
    :href="featured ? service.href : undefined"
    :type="featured ? undefined : 'button'"
    :aria-label="featured ? undefined : `Feature ${service.title}`"
    :data-menu-theme="surfaceTheme"
    class="group relative isolate block w-full snap-start overflow-hidden rounded-[26px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    :class="[
      toneClasses,
      featured ? 'min-h-[480px] sm:min-h-[540px]' : 'min-h-[270px] min-w-[245px] sm:min-w-[280px]',
    ]"
    @click="handleClick"
  >
    <img
      v-if="service.imageUrl"
      :src="service.imageUrl"
      alt=""
      loading="lazy"
      decoding="async"
      class="absolute inset-0 -z-10 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"
    />

    <div
      v-else
      class="absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <span class="absolute -right-[12%] -bottom-[18%] size-[68%] rounded-full border border-current/10" />
      <span class="absolute right-[8%] bottom-[5%] size-[42%] rounded-full border border-current/10" />
      <span
        class="absolute right-[10%] bottom-[10%] flex aspect-square w-[44%] items-center justify-center rounded-full bg-white/22 shadow-[0_24px_60px_rgba(9,30,46,0.12)] backdrop-blur-sm motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-2"
      >
        <component :is="iconComponent" :size="featured ? 82 : 54" :stroke-width="1.05" />
      </span>
    </div>

    <div class="relative flex h-full min-h-[inherit] flex-col p-6 sm:p-7" :class="featured ? 'lg:p-9' : undefined">
      <div class="flex items-start justify-between gap-6">
        <div>
          <p class="type-label tracking-[0.16em] opacity-55 uppercase">{{ service.id }}</p>
          <h3 class="type-h5 mt-3 max-w-[18rem] text-balance">{{ limitedTitle }}</h3>
        </div>

        <span
          v-if="featured"
          class="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/75 transition-transform duration-300 group-hover:-translate-x-1"
          aria-hidden="true"
        >
          <ArrowRight :size="22" :stroke-width="1.5" />
        </span>
      </div>

      <p
        v-if="featured"
        class="type-paragraph-sm mt-5 max-w-[330px] text-pretty"
        :class="supportingTextClasses"
      >
        {{ limitedDescription }}
      </p>

      <div v-if="featured && service.tags?.length" class="mt-auto flex flex-wrap gap-2 pt-10">
        <span
          v-for="tag in service.tags"
          :key="tag"
          class="type-label rounded-full border border-current/15 bg-white/38 px-3.5 py-2 backdrop-blur-sm"
        >
          {{ tag }}
        </span>
      </div>

      <span
        v-if="!featured"
        class="mt-auto flex size-11 items-center justify-center rounded-full bg-white/78 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      >
        <ArrowRight :size="20" :stroke-width="1.5" />
      </span>
    </div>
  </component>
</template>

