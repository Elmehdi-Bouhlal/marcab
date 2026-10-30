<script setup lang="ts">
import AboutSection from './components/AboutSection.vue'
import FooterSection from './components/FooterSection.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import TrustedBySection from './components/TrustedBySection.vue'
import PageCloudLayout from './layouts/PageCloudLayout.vue'
</script>

<template>
  <UApp>
    <main>
      <HeroSection />
      <PageCloudLayout>
        <AboutSection />
        <TrustedBySection />
        <ServicesSection />
      </PageCloudLayout>
    </main>
    <FooterSection />
  </UApp>
</template>
