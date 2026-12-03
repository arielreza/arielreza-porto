<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { scrollToSection } from '@/composables/useLenis'
import { DOCK_SECTIONS } from '@/data/portfolio'

const activeSection = ref(DOCK_SECTIONS[0].id)

let observer = null
let lockUntil = 0
let scrollTicking = false

function updateActiveFromScroll() {
  if (Date.now() < lockUntil) return

  const scrollTop = window.scrollY
  const viewportHeight = window.innerHeight
  const docHeight = document.documentElement.scrollHeight

  if (scrollTop < 80) {
    activeSection.value = DOCK_SECTIONS[0].id
    return
  }

  if (scrollTop + viewportHeight >= docHeight - 40) {
    activeSection.value = DOCK_SECTIONS[DOCK_SECTIONS.length - 1].id
    return
  }

  const anchorY = scrollTop + viewportHeight * 0.35
  let current = DOCK_SECTIONS[0].id

  for (const section of DOCK_SECTIONS) {
    const el = document.getElementById(section.id)
    if (el && el.offsetTop <= anchorY) {
      current = section.id
    }
  }

  activeSection.value = current
}

function handleScroll() {
  if (scrollTicking) return
  scrollTicking = true
  window.requestAnimationFrame(() => {
    updateActiveFromScroll()
    scrollTicking = false
  })
}

function navigateTo(sectionId) {
  activeSection.value = sectionId
  lockUntil = Date.now() + 1150

  scrollToSection(sectionId)
}

onMounted(() => {
  const sectionEls = DOCK_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)

  if ('IntersectionObserver' in window && sectionEls.length > 0) {
    observer = new IntersectionObserver(
      () => {
        updateActiveFromScroll()
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0, 0.25, 0.5],
      },
    )

    sectionEls.forEach((el) => observer.observe(el))
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
  updateActiveFromScroll()
})

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav
    aria-label="Floating bottom dock"
    class="dock-safe-bottom fixed left-1/2 -translate-x-1/2 z-50 flex items-center gap-0.5 sm:gap-1 rounded-full border border-jet-border dark:border-white/15 bg-jet/90 dark:bg-[#18181C]/90 backdrop-blur-xl p-1 sm:p-1.5 shadow-xl max-w-[calc(100vw-0.75rem)] sm:max-w-[calc(100vw-2rem)] overflow-x-auto no-scrollbar"
  >
    <a
      v-for="section in DOCK_SECTIONS"
      :key="section.id"
      :href="`#${section.id}`"
      :aria-current="activeSection === section.id ? 'location' : undefined"
      class="inline-flex min-h-[44px] items-center justify-center gap-1 sm:gap-1.5 rounded-full px-2 sm:px-4 py-2 font-label text-[10.5px] sm:text-label-md whitespace-nowrap transition-colors duration-state-change shrink-0"
      :class="
        activeSection === section.id
          ? 'bg-jet-elevated dark:bg-[#26262D] text-on-jet dark:text-[#F5F3EE]'
          : 'text-jet-muted dark:text-[#C4C0B6] hover:text-on-jet dark:hover:text-[#F5F3EE]'
      "
      @click.prevent="navigateTo(section.id)"
    >
      <span
        class="h-1.5 w-1.5 rounded-full bg-vermilion transition-all duration-state-change shrink-0"
        :class="activeSection === section.id ? 'opacity-100 scale-100' : 'opacity-0 scale-0 w-0 -mr-1 sm:-mr-1.5'"
        aria-hidden="true"
      />
      <span>{{ section.label }}</span>
    </a>
  </nav>
</template>
