<script setup lang="ts">
import { computed } from 'vue'

type ButtonVariant = 'primary' | 'secondary'

const props = withDefaults(
  defineProps<{
    href?: string
    variant?: ButtonVariant
  }>(),
  {
    href: undefined,
    variant: 'primary',
  },
)

const variantClasses = computed(() =>
  props.variant === 'primary'
    ? 'border-white bg-white text-ink hover:border-white/90 hover:bg-white/90'
    : 'border-white/85 bg-white/5 text-white backdrop-blur-[2px] hover:bg-white/15',
)
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    class="type-button inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-[6px] border px-8 py-4 text-center shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto sm:min-w-64"
    :class="variantClasses"
  >
    <slot />
  </component>
</template>
