<script setup lang="ts">
import { ref } from 'vue'
import FullscreenNavigation from './FullscreenNavigation.vue'
import HeroHeader from './HeroHeader.vue'

const isMenuOpen = ref(false)

const handleMenuToggle = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <HeroHeader
    :is-menu-open="isMenuOpen"
    @menu-click="handleMenuToggle"
  />
  <FullscreenNavigation v-model="isMenuOpen" />
</template>
