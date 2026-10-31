<script setup lang="ts">
import { ref, type Component } from 'vue'
import { Mail, MapPin, Phone } from '@lucide/vue'
import footerBackgroundUrl from '../assets/footer/footer.webp'
import logoUrl from '../assets/logo.webp'
import { FOOTER_CONTACT_ITEMS, FOOTER_LINK_GROUPS } from '../constants/footer'
import { useScrollReveal } from '../composables/useScrollReveal'
import type { FooterContactIcon } from '../types/footer'
import CloudTransition from './ui/CloudTransition.vue'

const CONTACT_ICONS: Record<FooterContactIcon, Component> = {
  phone: Phone,
  email: Mail,
  location: MapPin,
}

const content = ref<HTMLElement | null>(null)
const currentYear = new Date().getFullYear()

useScrollReveal(content, {
  offsetY: 28,
  stagger: 0.08,
  duration: 0.8,
})
</script>

<template>
  <footer
    id="contact"
    data-menu-theme="dark"
    aria-label="MARCAB footer"
    class="relative isolate min-h-[900px] overflow-hidden bg-[#06233e] bg-cover bg-center text-white sm:min-h-[820px] lg:min-h-[720px]"
    :style="{ backgroundImage: `url(${footerBackgroundUrl})`, backgroundPosition: 'center bottom' }"
  >
    <CloudTransition
      back-color="#dce7e8"
      middle-color="#7898a8"
      front-color="#06233e"
    />

    <div
      class="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(3,28,51,0.2)_0%,rgba(3,28,51,0.04)_58%,rgba(3,18,35,0.3)_100%)]"
      aria-hidden="true"
    />

    <div
      ref="content"
      class="mx-auto flex min-h-[inherit] w-full max-w-[1600px] flex-col px-6 pt-16 pb-8 sm:px-10 sm:pt-20 sm:pb-10 lg:px-[52px] lg:pt-24"
    >
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 xl:gap-12">
        <div data-reveal class="sm:col-span-2 lg:col-span-4">
          <RouterLink
            to="/#home"
            class="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            aria-label="MARCAB home"
          >
            <img
              :src="logoUrl"
              alt="MARCAB — La Marocaine de Cabotage"
              class="h-auto w-[150px] sm:w-[172px]"
            />
          </RouterLink>
          <p class="type-paragraph-sm mt-6 max-w-[320px] text-pretty text-white/72">
            Trusted maritime expertise connecting Morocco to regional and international markets with care, precision, and dependable coordination.
          </p>
        </div>

        <nav
          v-for="group in FOOTER_LINK_GROUPS"
          :key="group.title"
          data-reveal
          :aria-label="`${group.title} footer navigation`"
          class="lg:col-span-2"
        >
          <h2 class="type-label tracking-[0.16em] text-white/55 uppercase">
            {{ group.title }}
          </h2>
          <ul class="mt-5 space-y-3">
            <li v-for="link in group.links" :key="link.href">
              <RouterLink
                :to="link.href"
                class="type-nav text-white/82 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div data-reveal class="sm:col-span-2 lg:col-span-4">
          <h2 class="type-label tracking-[0.16em] text-white/55 uppercase">
            Contact
          </h2>
          <ul class="mt-5 space-y-4">
            <li
              v-for="item in FOOTER_CONTACT_ITEMS"
              :key="`${item.label}-${item.value}`"
              class="flex items-start gap-3"
            >
              <component
                :is="CONTACT_ICONS[item.icon]"
                :size="18"
                :stroke-width="1.5"
                class="mt-0.5 shrink-0 text-white/72"
                aria-hidden="true"
              />
              <div>
                <p class="type-label text-white/48">{{ item.label }}</p>
                <a
                  v-if="item.href"
                  :href="item.href"
                  class="type-paragraph-sm mt-0.5 block text-white/86 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {{ item.value }}
                </a>
                <p v-else class="type-paragraph-sm mt-0.5 max-w-[340px] text-white/86">
                  {{ item.value }}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div
        data-reveal
        class="mt-auto flex flex-col gap-2 border-t border-white/18 pt-5 text-white/62 sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="type-label">© {{ currentYear }} MARCAB. All rights reserved.</p>
        <p class="type-label">La Marocaine de Cabotage</p>
      </div>
    </div>
  </footer>
</template>
