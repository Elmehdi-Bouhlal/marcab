<script setup lang="ts">
import { ArrowDown } from '@lucide/vue'

withDefaults(
  defineProps<{
    href?: string
    label?: string
  }>(),
  {
    href: '#about',
    label: 'Scroll to explore more',
  },
)
</script>

<template>
  <a
    :href="href"
    :aria-label="label"
    class="inline-flex size-12 animate-bounce items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:animate-none"
  >
    <ArrowDown :size="36" :stroke-width="1.5" aria-hidden="true" />
  </a>
</template>
