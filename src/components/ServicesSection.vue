<script setup lang="ts">
import { computed, ref, type Component } from 'vue'
import { Anchor, ArrowLeft, ArrowRight, Gauge, Route, Ship } from '@lucide/vue'
import cloudUrl from '../assets/cloud.webp'
import { SERVICES } from '../constants/services'
import { useFloatingMotion } from '../composables/useFloatingMotion'
import { useScrollReveal } from '../composables/useScrollReveal'
import type { ServiceIcon } from '../types/service'
import CompanyQuote from './ui/CompanyQuote.vue'

const SERVICE_ICONS: Record<ServiceIcon, Component> = {
  maritime: Ship,
  chartering: Route,
  agency: Anchor,
  performance: Gauge,
}

const content = ref<HTMLElement | null>(null)
const serviceCloud = ref<HTMLElement | null>(null)
const activeServiceId = ref(SERVICES[0]?.id ?? '')

useFloatingMotion(serviceCloud)

const activeServiceIndex = computed(() => {
  const index = SERVICES.findIndex((service) => service.id === activeServiceId.value)
  return index >= 0 ? index : 0
})

const activeService = computed(() => SERVICES[activeServiceIndex.value] ?? SERVICES[0]!)
const activeServiceIcon = computed(() => SERVICE_ICONS[activeService.value.icon])
const activeServicePosition = computed(() => String(activeServiceIndex.value + 1).padStart(2, '0'))
const serviceCount = String(SERVICES.length).padStart(2, '0')

const activateService = (serviceId: string) => {
  activeServiceId.value = serviceId
}

const showService = (direction: -1 | 1) => {
  const nextIndex = (activeServiceIndex.value + direction + SERVICES.length) % SERVICES.length
  const nextService = SERVICES[nextIndex]

  if (nextService) {
    activateService(nextService.id)
  }
}

useScrollReveal(content, {
  offsetY: 28,
  stagger: 0.09,
  duration: 0.8,
})
</script>

<template>
  <section
    id="services"
    data-menu-theme="light"
    aria-labelledby="services-title"
    class="relative z-20 overflow-x-clip bg-transparent text-[#0d2237]"
  >
    <div
      ref="content"
      class="mx-auto w-full max-w-[1600px] px-6 pt-6 pb-16 sm:px-10 sm:pt-8 sm:pb-20 lg:px-[52px] lg:pt-10 lg:pb-24"
    >
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div data-reveal class="min-w-0 lg:col-span-6">
          <div
            ref="serviceCloud"
            class="relative mx-auto aspect-square w-full max-w-[500px]"
          >
            <img
              :src="cloudUrl"
              alt=""
              loading="lazy"
              decoding="async"
              class="pointer-events-none absolute inset-0 z-0 size-full object-contain"
            />

            <Transition name="service-cloud" mode="out-in">
              <article
                :key="activeService.id"
                class="service-cloud__content absolute z-10 flex flex-col items-center justify-center text-center"
              >
                <component
                  :is="activeServiceIcon"
                  class="size-10 sm:size-12"
                  :stroke-width="1.2"
                  aria-hidden="true"
                />
                <p class="type-label mt-3 tracking-[0.16em] text-[#526975] uppercase">
                  {{ activeService.id }} — Service
                </p>
                <h3 class="type-h4 mt-2 max-w-[300px] text-balance">
                  {{ activeService.title }}
                </h3>
                <p class="type-paragraph-sm mt-3 max-w-[300px] text-pretty text-[#526975]">
                  {{ activeService.description }}
                </p>
              </article>
            </Transition>
          </div>

          <div class="mt-2 flex items-center justify-center gap-4 sm:gap-5">
            <button
              type="button"
              class="flex size-11 items-center justify-center rounded-full bg-[#e8eee6] transition-colors hover:bg-[#d5e1dc] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d2237]"
              aria-label="Show previous service"
              @click="showService(-1)"
            >
              <ArrowLeft :size="20" :stroke-width="1.5" aria-hidden="true" />
            </button>

            <div
              class="flex items-center"
              role="group"
              aria-label="Select a service"
            >
              <button
                v-for="service in SERVICES"
                :key="service.id"
                type="button"
                class="group flex size-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d2237]"
                :aria-label="`Show ${service.title}`"
                :aria-current="service.id === activeService.id ? 'true' : undefined"
                @click="activateService(service.id)"
              >
                <span
                  aria-hidden="true"
                  class="h-2 rounded-full transition-[width,background-color] duration-300"
                  :class="service.id === activeService.id ? 'w-6 bg-[#0d2237]' : 'w-2 bg-[#0d2237]/24 group-hover:bg-[#0d2237]/45'"
                />
              </button>
            </div>

            <span class="type-label min-w-[46px] text-center text-[#526975]">
              {{ activeServicePosition }} / {{ serviceCount }}
            </span>

            <button
              type="button"
              class="flex size-11 items-center justify-center rounded-full bg-[#e8eee6] transition-colors hover:bg-[#d5e1dc] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d2237]"
              aria-label="Show next service"
              @click="showService(1)"
            >
              <ArrowRight :size="20" :stroke-width="1.5" aria-hidden="true" />
            </button>
          </div>

          <p class="sr-only" aria-live="polite">
            Featured service: {{ activeService.title }}
          </p>
        </div>

        <header class="max-w-[590px] lg:col-span-6 lg:justify-self-end">
          <h2
            id="services-title"
            data-reveal
            class="type-h2 text-balance"
          >
            Our Services
          </h2>

          <CompanyQuote
            data-reveal
            class="mt-6 sm:mt-8"
          />

          <p
            data-reveal
            class="type-paragraph-lg mt-6 text-justify text-[#526975] hyphens-auto"
          >
            MARCAB provides specialized maritime solutions across Morocco, the Mediterranean, Europe, and West Africa. As an experienced operator in the liquid-bulk logistics chain, we support clients through maritime transport, vessel chartering, vessel agency services, and disciplined operational performance. Our teams combine technical knowledge, responsive coordination, and rigorous standards to plan each movement with care. From selecting the right capacity to managing port calls and evolving operational requirements, we work closely with our partners to keep hydrocarbon supply chains safe, efficient, and dependable from one stage to the next.
          </p>
        </header>
      </div>
    </div>
  </section>
</template>

<style scoped>
.service-cloud__content {
  inset: 14%;
}

.service-cloud-enter-active,
.service-cloud-leave-active {
  transition:
    opacity 280ms ease,
    transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
}

.service-cloud-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.98);
}

.service-cloud-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}

@media (min-width: 40rem) {
  .service-cloud__content {
    inset: 18%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .service-cloud-enter-active,
  .service-cloud-leave-active {
    transition: none;
  }
}
</style>
