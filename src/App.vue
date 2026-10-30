<script setup lang="ts">
import AboutSection from './components/AboutSection.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import PageCloudLayout from './layouts/PageCloudLayout.vue'
</script>

<template>
  <main>
    <HeroSection />
    <PageCloudLayout>
      <AboutSection />
      <ServicesSection />
    </PageCloudLayout>
  </main>
</template>
