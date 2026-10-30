<script setup lang="ts">
import leftCloudUrl from '../assets/layout/left-cloud.webp'
import rightCloudUrl from '../assets/layout/right-cloud.webp'
</script>

<template>
  <div
    data-menu-theme="light"
    class="relative isolate bg-[#dce7e8]"
  >
    <!-- Temporarily hidden; retain this layer for future page-background restoration. -->
    <div
      aria-hidden="true"
      class="pointer-events-none sticky top-0 z-0 -mb-[100svh] hidden h-[100svh] overflow-hidden"
    >
      <img
        :src="leftCloudUrl"
        alt=""
        decoding="async"
        class="absolute top-1/2 left-0 h-[112svh] w-auto max-w-none -translate-y-1/2 select-none sm:h-[116svh] lg:h-[120svh]"
      >
      <img
        :src="rightCloudUrl"
        alt=""
        decoding="async"
        class="absolute top-1/2 right-0 h-[112svh] w-auto max-w-none -translate-y-1/2 select-none sm:h-[116svh] lg:h-[120svh]"
      >
    </div>

    <div class="relative z-10">
      <slot />
    </div>
  </div>
</template>
