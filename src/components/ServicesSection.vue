<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { SERVICES } from '../constants/services'
import { useScrollReveal } from '../composables/useScrollReveal'
import ServiceCard from './ui/ServiceCard.vue'

const content = ref<HTMLElement | null>(null)
const activeServiceId = ref(SERVICES[0]?.id ?? '')
const previousServiceId = ref<string | null>(null)

const activeServiceIndex = computed(() => {
  const index = SERVICES.findIndex((service) => service.id === activeServiceId.value)
  return index >= 0 ? index : 0
})

const activeService = computed(() => SERVICES[activeServiceIndex.value] ?? SERVICES[0]!)

const secondaryServices = computed(() => {
  const services = SERVICES.filter((service) => service.id !== activeService.value.id)

  if (!previousServiceId.value) return services

  return [...services].sort((firstService, secondService) =>
    Number(secondService.id === previousServiceId.value) -
    Number(firstService.id === previousServiceId.value),
  )
})

const activateService = (serviceId: string) => {
  if (serviceId === activeService.value.id) return

  previousServiceId.value = activeService.value.id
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
  offsetY: 32,
  stagger: 0.08,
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
      class="mx-auto w-full max-w-[1600px] px-6 pt-12 pb-20 sm:px-10 sm:pt-16 sm:pb-28 lg:px-[52px] lg:pt-20 lg:pb-36"
    >
      <header>
        <h2
          id="services-title"
          data-reveal
          class="type-h2 max-w-[760px] text-balance"
        >
          Explore our services
        </h2>
      </header>

      <div class="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <div data-reveal class="lg:col-span-6 xl:col-span-7">
          <Transition name="service-featured" mode="out-in">
            <ServiceCard
              :key="activeService.id"
              :service="activeService"
              featured
            />
          </Transition>
        </div>

        <div class="flex min-w-0 flex-col lg:col-span-6 xl:col-span-5">
          <TransitionGroup
            name="service-list"
            tag="div"
            data-reveal
            class="grid snap-x snap-mandatory auto-cols-[minmax(245px,78%)] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] sm:auto-cols-[minmax(280px,58%)] [&::-webkit-scrollbar]:hidden"
          >
            <ServiceCard
              v-for="service in secondaryServices"
              :key="service.id"
              :service="service"
              @select="activateService"
            />
          </TransitionGroup>

          <div data-reveal class="mt-9 max-w-[570px] lg:mt-auto lg:pt-10">
            <p class="type-paragraph text-pretty text-[#4f606d]">
              Discover flexible maritime solutions designed to simplify coastal movement, coordinate every stage, and keep cargo progressing with confidence.
            </p>
            <a
              href="#contact"
              class="type-nav mt-5 inline-flex items-center gap-2 border-b border-[#0d2237]/35 pb-1 transition-colors hover:border-[#0d2237] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d2237]"
            >
              Discuss your requirements
              <ArrowRight :size="17" :stroke-width="1.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div data-reveal class="mt-8 flex items-center gap-3">
        <button
          type="button"
          class="flex size-11 items-center justify-center rounded-full bg-[#e8eee6] text-[#0d2237] transition-colors hover:bg-[#dce6da] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Feature previous service"
          @click="showService(-1)"
        >
          <ArrowLeft :size="20" :stroke-width="1.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="flex size-11 items-center justify-center rounded-full bg-[#e8eee6] text-[#0d2237] transition-colors hover:bg-[#dce6da] disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Feature next service"
          @click="showService(1)"
        >
          <ArrowRight :size="20" :stroke-width="1.5" aria-hidden="true" />
        </button>
        <span class="ml-3 h-px flex-1 bg-[#0d2237]/12" aria-hidden="true" />
      </div>

      <p class="sr-only" aria-live="polite">
        Featured service: {{ activeService.title }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.service-featured-enter-active,
.service-featured-leave-active,
.service-list-enter-active,
.service-list-leave-active,
.service-list-move {
  transition:
    opacity 360ms ease,
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.service-featured-enter-from,
.service-list-enter-from {
  opacity: 0;
  transform: translateY(14px) scale(0.985);
}

.service-featured-leave-to,
.service-list-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.985);
}

@media (prefers-reduced-motion: reduce) {
  .service-featured-enter-active,
  .service-featured-leave-active,
  .service-list-enter-active,
  .service-list-leave-active,
  .service-list-move {
    transition: none;
  }
}
</style>

