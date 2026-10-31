<script setup lang="ts">
import AboutOperationsSection from '../components/about/AboutOperationsSection.vue'
import AboutPageHero from '../components/about/AboutPageHero.vue'
import AboutStandardsSection from '../components/about/AboutStandardsSection.vue'
import AboutStorySection from '../components/about/AboutStorySection.vue'
import AboutValuesSection from '../components/about/AboutValuesSection.vue'
import FooterSection from '../components/FooterSection.vue'
</script>

<template>
  <main>
    <AboutPageHero />
    <AboutStorySection />
    <AboutOperationsSection />
    <AboutStandardsSection />
    <AboutValuesSection />
  </main>
  <FooterSection />
</template>
