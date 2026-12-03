<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { destroyLenis, initLenis, scrollProgress } from './composables/useLenis'
import TopHeader from './components/TopHeader.vue'
import HeroBento from './components/HeroBento.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import TheWallSection from './components/TheWallSection.vue'
import CredentialsSection from './components/CredentialsSection.vue'
import FooterSection from './components/FooterSection.vue'
import FloatingDock from './components/FloatingDock.vue'

onMounted(() => {
  initLenis()
})

onBeforeUnmount(() => {
  destroyLenis()
})
</script>

<template>
  <div class="relative isolate min-h-screen flex flex-col pb-[calc(8.5rem+env(safe-area-inset-bottom,0px))] sm:pb-36">
    <!-- Subtle Dark-Mode Atmospheric Depth Layer -->
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 -z-10 opacity-0 dark:opacity-100 transition-opacity duration-300 motion-reduce:transition-none"
      style="
        background:
          radial-gradient(640px circle at 88% 12%, rgba(230, 57, 0, 0.08) 0%, transparent 65%),
          radial-gradient(720px circle at 12% 58%, rgba(30, 41, 59, 0.14) 0%, transparent 70%);
      "
    />

    <!-- Top 2px Vermilion Reading Progress Bar -->
    <div
      aria-hidden="true"
      class="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none origin-left bg-vermilion will-change-transform"
      :style="{ transform: `scaleX(${scrollProgress})` }"
    />

    <TopHeader />

    <main class="flex-1 flex flex-col gap-14 sm:gap-20 pt-5 sm:pt-8">
      <HeroBento />
      <ExperienceSection />
      <ProjectsSection />
      <TheWallSection />
      <CredentialsSection />
    </main>

    <FooterSection />
    <FloatingDock />
  </div>
</template>
