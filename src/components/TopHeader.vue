<script setup>
import { scrollToSection } from '@/composables/useLenis'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <header class="sticky top-0 z-40 w-full border-b border-ink/10 dark:border-white/12 bg-paper/85 dark:bg-[#0B0B0C]/85 text-ink backdrop-blur-md">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 sm:py-4 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
      <!-- Left: Brand Mark + Coordinates -->
      <a
        href="#work"
        class="inline-flex min-h-[44px] items-center gap-3 min-w-0 group"
        @click.prevent="scrollToSection('#work')"
      >
        <span class="font-display text-[15px] leading-5 sm:text-title-lg text-ink tracking-tight whitespace-nowrap transition-colors duration-state-change group-hover:text-primary dark:group-hover:text-vermilion">
          ARIELREZA // ZA
        </span>
        <span class="hidden md:inline font-mono text-mono-sm text-muted tabular-nums whitespace-nowrap">
          7.96°S, 112.63°E — JKT / MLG
        </span>
      </a>

      <!-- Right: Availability Pill + Theme Switcher + Collaborate CTA -->
      <div class="flex items-center gap-1.5 sm:gap-3 shrink-0">
        <div class="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border-stone dark:border-white/12 bg-card dark:bg-[#161619] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] px-3.5 py-1.5">
          <span class="h-2 w-2 rounded-full bg-vermilion shrink-0" aria-hidden="true" />
          <span class="font-mono text-mono-sm text-ink whitespace-nowrap">OPEN FOR WORK &amp; GIGS</span>
        </div>

        <button
          type="button"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border border-border-stone dark:border-white/12 bg-card dark:bg-[#161619] px-0 sm:px-3 py-2 font-mono text-mono-sm text-ink transition-colors duration-state-change hover:border-ink dark:hover:border-vermilion/60 hover:bg-card-subtle dark:hover:bg-[#1F1F24]"
          @click="toggleTheme"
        >
          <!-- Sun icon when dark mode is active (click for Light) -->
          <svg
            v-if="isDark"
            viewBox="0 0 24 24"
            class="h-4 w-4 text-vermilion fill-none stroke-current shrink-0"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <!-- Moon icon when light mode is active (click for Dark) -->
          <svg
            v-else
            viewBox="0 0 24 24"
            class="h-4 w-4 text-ink fill-none stroke-current shrink-0"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          <span class="hidden sm:inline">{{ isDark ? 'LIGHT' : 'DARK' }}</span>
        </button>

        <a
          href="#contact"
          class="inline-flex min-h-[44px] items-center gap-1 sm:gap-1.5 rounded-full bg-ink text-paper dark:bg-primary dark:text-white px-3 sm:px-4 py-2 font-mono text-[11px] sm:text-mono-sm whitespace-nowrap transition-colors duration-state-change hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-[#09090B]"
          @click.prevent="scrollToSection('#contact')"
        >
          <span class="sm:hidden h-1.5 w-1.5 rounded-full bg-vermilion dark:bg-white shrink-0" aria-hidden="true" />
          <span>Let's Collaborate</span>
          <span class="material-symbols-outlined text-[14px] sm:text-[15px] leading-none" aria-hidden="true">north_east</span>
        </a>
      </div>
    </div>
  </header>
</template>
