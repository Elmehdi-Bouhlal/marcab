<script setup lang="ts">
import logoUrl from '../assets/logo.webp'
import MenuToggleButton from './ui/MenuToggleButton.vue'

withDefaults(
  defineProps<{
    isMenuOpen?: boolean
  }>(),
  {
    isMenuOpen: false,
  },
)

defineEmits<{
  menuClick: []
}>()
</script>

<template>
  <header class="flex w-full items-start justify-between">
    <RouterLink
      to="/"
      class="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      aria-label="Marcab home"
    >
      <img
        :src="logoUrl"
        alt="Marcab — La Marocaine de Cabotage"
        class="h-auto w-[136px] sm:w-[158px]"
      />
    </RouterLink>

    <Teleport to="body">
      <MenuToggleButton
        :is-open="isMenuOpen"
        @toggle="$emit('menuClick')"
      />
    </Teleport>
  </header>
</template>
