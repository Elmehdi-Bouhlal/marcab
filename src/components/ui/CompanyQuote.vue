<script setup lang="ts">
import { ShipCargo } from '@lucide/vue'
</script>

<template>
  <div class="flex max-w-[360px] items-start gap-4 text-[#0d2237] sm:gap-5">
    <span
      aria-hidden="true"
      class="font-serif text-[72px] leading-[0.78]"
    >
      “
    </span>

    <div class="min-w-0 flex-1 pt-1">
      <span aria-hidden="true" class="flex items-center">
        <span class="h-px flex-1 bg-[#0d2237]/45" />
        <span class="size-1.5 rounded-full bg-[#0d2237]" />
      </span>
      <div class="mt-4 flex items-center gap-3">
        <ShipCargo :size="32" :stroke-width="1.35" aria-hidden="true" />
        <p class="type-h3 text-left">MARCAB</p>
      </div>
    </div>
  </div>
</template>
