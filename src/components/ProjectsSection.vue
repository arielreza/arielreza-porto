<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref } from 'vue'
import { jumpScrollBy } from '@/composables/useLenis'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { useTheme } from '@/composables/useTheme'
import { FEATURED_PROJECT, PROJECTS } from '@/data/portfolio'
import SwissImage from './SwissImage.vue'

const { prefersReducedMotion } = useReducedMotion()
const { isDark } = useTheme()

const showAll = ref(false)
const projectsTrackRef = ref(null)
const toggleBarRef = ref(null)
const activeMobileIndex = ref(1)
const highlightedProjects = PROJECTS.filter((project) => project.highlighted)
const visibleProjects = computed(() => (showAll.value ? PROJECTS : highlightedProjects))
const totalProjectsCount = 1 + PROJECTS.length
const highlightedProjectsCount = 1 + highlightedProjects.length

const PROJECT_LINK_PILL_CLASS =
  'inline-flex min-h-[44px] sm:min-h-[32px] items-center gap-1.5 rounded-full border border-ink dark:border-white/15 bg-paper dark:bg-[#18181C] px-3.5 sm:px-3 py-2 sm:py-1 font-mono text-mono-sm text-[#0D0D0D] dark:text-[#F5F3EE] transition-colors duration-state-change hover:border-primary hover:bg-primary hover:text-[#FFFFFF] dark:hover:border-primary dark:hover:bg-primary dark:hover:text-[#FFFFFF]'

const cardEffects = reactive({})
let tiltRafId = null
let pendingTilt = null

function ensureCardState(key) {
  if (!cardEffects[key]) {
    cardEffects[key] = {
      active: false,
      x: 0,
      y: 0,
      rx: 0,
      ry: 0,
    }
  }
  return cardEffects[key]
}

function getTrackElement() {
  const target = projectsTrackRef.value
  return target?.$el || target || null
}

async function toggleShowAll() {
  const next = !showAll.value
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const trackEl = getTrackElement()
  const beforeTop = toggleBarRef.value?.getBoundingClientRect().top ?? null

  if (next) {
    activeMobileIndex.value = 1
  } else if (trackEl) {
    trackEl.scrollLeft = 0
  }

  showAll.value = next
  await nextTick()

  if (beforeTop !== null && toggleBarRef.value) {
    const afterTop = toggleBarRef.value.getBoundingClientRect().top
    const delta = afterTop - beforeTop
    if ((isMobile || !next) && Math.abs(delta) > 1) {
      jumpScrollBy(delta)
    }
  }
}

function onMobileTrackScroll(event) {
  if (!showAll.value) return
  const el = event.currentTarget
  if (!el || window.innerWidth >= 768) return
  const firstChild = el.firstElementChild
  const step = firstChild ? firstChild.offsetWidth + 16 : el.clientWidth * 0.85
  if (step <= 0) return
  const index = Math.min(
    visibleProjects.value.length,
    Math.max(1, Math.round(el.scrollLeft / step) + 1),
  )
  activeMobileIndex.value = index
}

function onBeforeLeave(el) {
  if (prefersReducedMotion.value) return
  if (window.innerWidth < 768) return
  el.style.left = `${el.offsetLeft}px`
  el.style.top = `${el.offsetTop}px`
  el.style.width = `${el.offsetWidth}px`
  el.style.height = `${el.offsetHeight}px`
}

function formatTwoDigit(value) {
  return String(value).padStart(2, '0')
}

function formatProjectCode(index) {
  return `PROJECT ${formatTwoDigit(index + 2)}`
}

function cardSpanClass(index, total) {
  const remainder = total % 3
  const twoUpCount =
    remainder === 0 ? 0 : remainder === 1 ? Math.min(total, 4) : Math.min(total, 2)
  const isTwoUp = index < twoUpCount
  const isLastOddMd = total % 2 === 1 && index === total - 1
  return [
    isTwoUp ? 'lg:col-span-3' : 'lg:col-span-2',
    isLastOddMd ? 'md:col-span-2' : '',
  ]
}

function cardTransformStyle(key) {
  if (prefersReducedMotion.value) return undefined
  const state = cardEffects[key]
  if (!state || !state.active) {
    return {
      transform: 'perspective(900px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)',
    }
  }
  return {
    transform: `perspective(900px) translate3d(0, -2px, 0) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg)`,
  }
}

function spotlightStyle(key, isDark = false) {
  if (prefersReducedMotion.value) return { opacity: 0 }
  const state = cardEffects[key]
  if (!state || !state.active) {
    return { opacity: 0 }
  }
  const primaryGlow = isDark ? 'rgba(230, 57, 0, 0.2)' : 'rgba(230, 57, 0, 0.11)'
  const secondaryGlow = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(13, 13, 13, 0.04)'
  return {
    opacity: 1,
    background: `radial-gradient(360px circle at ${state.x}px ${state.y}px, ${primaryGlow} 0%, ${secondaryGlow} 42%, transparent 72%)`,
  }
}

function onCardPointerMove(key, event) {
  if (prefersReducedMotion.value || event.pointerType === 'touch') return
  pendingTilt = {
    key,
    clientX: event.clientX,
    clientY: event.clientY,
    target: event.currentTarget,
  }
  if (!tiltRafId) {
    tiltRafId = window.requestAnimationFrame(() => {
      tiltRafId = null
      if (!pendingTilt) return
      const { key: cardKey, clientX, clientY, target } = pendingTilt
      const rect = target.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const localX = clientX - rect.left
      const localY = clientY - rect.top
      const normX = Math.max(-1, Math.min(1, (localX / rect.width) * 2 - 1))
      const normY = Math.max(-1, Math.min(1, (localY / rect.height) * 2 - 1))

      const state = ensureCardState(cardKey)
      state.active = true
      state.x = localX
      state.y = localY
      state.rx = -normY * 3
      state.ry = normX * 3
    })
  }
}

function onCardPointerLeave(key) {
  if (pendingTilt?.key === key) {
    pendingTilt = null
  }
  const state = ensureCardState(key)
  state.active = false
  state.rx = 0
  state.ry = 0
}

onBeforeUnmount(() => {
  if (tiltRafId) {
    window.cancelAnimationFrame(tiltRafId)
    tiltRafId = null
  }
})
</script>

<template>
  <section id="projects" class="px-4 sm:px-6 scroll-mt-20 sm:scroll-mt-24 [overflow-anchor:none]">
    <div class="max-w-6xl mx-auto flex flex-col gap-8">
      <div class="flex flex-col gap-2">
        <div v-reveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div class="flex flex-col gap-2">
            <span class="font-mono text-mono-sm text-primary uppercase">
              02 // SELECTED PROJECTS
            </span>
            <h2 class="font-display text-display-lg-mobile md:text-display-lg text-ink">
              Systems built to solve real operational problems.
            </h2>
          </div>
          <span class="font-mono text-mono-sm text-muted tabular-nums uppercase">
            {{
              showAll
                ? `ALL ${totalProjectsCount} PROJECTS`
                : `${formatTwoDigit(highlightedProjectsCount)} HIGHLIGHTED • ${totalProjectsCount} TOTAL`
            }}
          </span>
        </div>
        <span v-reveal="100" class="reveal-line block h-px w-full bg-ink mt-3" aria-hidden="true" />
      </div>

      <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 items-stretch">
        <!-- Featured Wide Card (Jet Black #0D0D0D Dark Contrast Card): PopUpPOS -->
        <div v-reveal="90" class="md:col-span-2 lg:col-span-6">
          <article
            :style="cardTransformStyle('featured')"
            class="project-tilt-card relative overflow-hidden rounded-md border border-ink dark:border-white/12 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] hover:border-primary dark:hover:border-vermilion/60 bg-jet dark:bg-[#131316] p-5 sm:p-8 text-on-jet grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center min-w-0"
            @pointermove="onCardPointerMove('featured', $event)"
            @pointerleave="onCardPointerLeave('featured')"
          >
            <!-- Cursor-Tracking Radial Spotlight -->
            <div
              class="pointer-events-none absolute inset-0 transition-opacity duration-state-change"
              :style="spotlightStyle('featured', true)"
              aria-hidden="true"
            />

            <div class="relative z-10 lg:col-span-7 flex flex-col gap-5">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="font-mono text-mono-sm text-vermilion tabular-nums">
                  {{ FEATURED_PROJECT.code }}
                </span>
                <span class="rounded-full bg-primary px-3 py-1 font-mono text-mono-sm text-on-primary">
                  {{ FEATURED_PROJECT.badge }}
                </span>
                <span class="font-mono text-mono-sm text-jet-muted">
                  {{ FEATURED_PROJECT.subtitle }}
                </span>
              </div>
              <h3 class="font-display text-headline-md text-on-jet">
                {{ FEATURED_PROJECT.title }}
              </h3>
              <p class="font-body text-body-md text-jet-muted text-pretty">
                {{ FEATURED_PROJECT.description }}
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in FEATURED_PROJECT.tags"
                  :key="tag"
                  class="rounded-sm border border-jet-border dark:border-white/12 bg-jet-elevated dark:bg-[#1B1B20] px-3 py-1 font-mono text-mono-sm text-on-jet-elevated"
                >
                  {{ tag }}
                </span>
              </div>

              <div class="pt-4 border-t border-jet-border dark:border-white/12 flex items-center justify-between gap-3">
                <a
                  v-if="FEATURED_PROJECT.repoUrl"
                  :href="FEATURED_PROJECT.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="`View ${FEATURED_PROJECT.title} repository on GitHub`"
                  class="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-2 rounded-full border border-jet-border dark:border-white/15 bg-jet-elevated dark:bg-[#1B1B20] px-4 py-2 sm:py-1.5 font-mono text-mono-sm text-on-jet transition-colors duration-state-change hover:border-vermilion hover:bg-vermilion hover:text-on-vermilion dark:hover:text-white"
                  @click.stop
                >
                  <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current shrink-0" aria-hidden="true">
                    <path
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>GITHUB ↗</span>
                </a>
                <span
                  v-else
                  class="inline-flex items-center rounded-full border border-jet-border dark:border-white/12 bg-jet-elevated dark:bg-[#1B1B20] px-3.5 py-1 font-mono text-mono-sm text-jet-muted"
                >
                  PRIVATE / CLIENT
                </span>
              </div>
            </div>

            <div class="relative z-10 lg:col-span-5 overflow-hidden rounded-sm border border-jet-border dark:border-white/12 bg-jet-elevated dark:bg-[#1B1B20] h-64">
              <SwissImage
                :src="FEATURED_PROJECT.image.src"
                :alt="FEATURED_PROJECT.image.alt"
                :fallback-code="FEATURED_PROJECT.image.fallbackCode"
                :fallback-label="FEATURED_PROJECT.image.fallbackLabel"
                img-class="w-full h-64 object-cover"
              />
            </div>
          </article>
        </div>

        <!-- Highlighted / Expanded Project Cards with Smooth Staggered TransitionGroup -->
        <TransitionGroup
          ref="projectsTrackRef"
          v-reveal="140"
          tag="div"
          name="project-grid"
          :class="[
            showAll
              ? 'flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-6 md:gap-5 md:overflow-x-clip no-scrollbar'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 overflow-x-clip',
            'md:col-span-2 lg:col-span-6 items-stretch relative min-w-0 [overflow-anchor:none]',
          ]"
          @scroll.passive="onMobileTrackScroll"
          @before-leave="onBeforeLeave"
        >
          <div
            v-for="(project, index) in visibleProjects"
            :key="project.id"
            :style="{
              '--stagger-index': Math.max(0, Math.min(index - highlightedProjects.length, 6)),
            }"
            :class="[
              'project-grid-item min-w-0',
              showAll ? 'w-[84vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-start' : '',
              ...cardSpanClass(index, visibleProjects.length),
            ]"
          >
            <article
              :style="cardTransformStyle(project.id)"
              class="project-tilt-card relative overflow-hidden h-full rounded-md border border-ink dark:border-white/12 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] p-5 pb-6 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 hover:border-primary dark:hover:border-vermilion/60 min-w-0"
              @pointermove="onCardPointerMove(project.id, $event)"
              @pointerleave="onCardPointerLeave(project.id)"
            >
              <!-- Cursor-Tracking Radial Spotlight -->
              <div
                class="pointer-events-none absolute inset-0 transition-opacity duration-state-change"
                :style="spotlightStyle(project.id, isDark)"
                aria-hidden="true"
              />

              <div class="relative z-10 flex flex-col gap-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="font-mono text-mono-sm text-primary tabular-nums">
                    {{ formatProjectCode(index) }}
                  </span>
                  <span class="font-mono text-mono-sm text-muted tabular-nums">{{ project.period }}</span>
                </div>
                <p
                  v-if="project.eyebrow"
                  class="font-mono text-[11px] leading-4 text-[#4A4740] dark:text-[#C4C0B6] uppercase tracking-wide"
                >
                  {{ project.eyebrow }}
                </p>
                <h3 class="font-display text-title-lg text-ink text-balance">
                  {{ project.title }}
                </h3>
                <p class="font-body text-body-md text-muted text-pretty">
                  {{ project.description }}
                </p>
              </div>

              <div class="relative z-10 flex flex-col gap-3 pt-3 border-t border-border-stone dark:border-white/10">
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tag in project.tags"
                    :key="tag"
                    class="rounded-sm bg-[#EAE7DF] dark:bg-[#18181C] px-2.5 py-1 font-mono text-mono-sm text-[#0D0D0D] dark:text-[#F5F3EE] dark:border dark:border-white/15"
                  >
                    {{ tag }}
                  </span>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <a
                      v-if="project.liveUrl"
                      :href="project.liveUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      :aria-label="`Visit ${project.title} live website`"
                      :class="PROJECT_LINK_PILL_CLASS"
                      @click.stop
                    >
                      <svg
                        viewBox="0 0 24 24"
                        class="h-3.5 w-3.5 fill-none stroke-current shrink-0"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
                      </svg>
                      <span>LIVE SITE ↗</span>
                    </a>

                    <a
                      v-if="project.repoUrl"
                      :href="project.repoUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      :aria-label="`View ${project.title} repository on GitHub`"
                      :class="PROJECT_LINK_PILL_CLASS"
                      @click.stop
                    >
                      <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true">
                        <path
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      <span>GITHUB ↗</span>
                    </a>

                    <span
                      v-if="!project.liveUrl && !project.repoUrl"
                      class="inline-flex items-center rounded-full border border-border-stone dark:border-white/15 bg-paper dark:bg-[#18181C] px-3 py-1 font-mono text-mono-sm text-muted"
                    >
                      PRIVATE / CLIENT
                    </span>
                  </div>

                  <span
                    v-if="project.roleBadge"
                    class="inline-flex items-center rounded-full bg-vermilion-soft px-2.5 py-1 font-mono text-[11px] leading-none text-on-vermilion-soft"
                  >
                    {{ project.roleBadge }}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </TransitionGroup>

        <!-- Mobile Swipe Counter When Expanded -->
        <div
          v-if="showAll"
          class="md:hidden flex items-center justify-between gap-2 font-mono text-[11px] text-muted uppercase pt-0.5"
        >
          <span>SWIPE PROJECTS HORIZONTALLY →</span>
          <span class="tabular-nums text-ink">
            {{ formatTwoDigit(activeMobileIndex) }} / {{ formatTwoDigit(visibleProjects.length) }}
          </span>
        </div>
      </div>

      <!-- See All / Show Highlighted Toggle Bar -->
      <div
        ref="toggleBarRef"
        class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4 pt-1 [overflow-anchor:none]"
      >
        <span class="font-mono text-mono-sm text-muted tabular-nums uppercase">
          SHOWING {{ formatTwoDigit(showAll ? totalProjectsCount : highlightedProjectsCount) }} OF {{ totalProjectsCount }} PROJECTS
        </span>

        <button
          type="button"
          :aria-expanded="showAll"
          aria-controls="projects-grid"
          class="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-ink dark:border-white/15 bg-card dark:bg-[#18181C] px-6 py-3 sm:py-2.5 font-mono text-mono-sm text-[#0D0D0D] dark:text-[#F5F3EE] transition-colors duration-state-change hover:border-primary hover:bg-primary hover:text-[#FFFFFF] dark:hover:border-primary dark:hover:bg-primary dark:hover:text-[#FFFFFF]"
          @click="toggleShowAll"
        >
          <span>{{ showAll ? 'Show Highlighted' : `See All (${totalProjectsCount})` }}</span>
          <span
            class="material-symbols-outlined text-[16px] leading-none transition-transform duration-state-change"
            :class="{ 'rotate-180': showAll }"
            aria-hidden="true"
          >
            expand_more
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.project-tilt-card {
  will-change: transform;
  transition:
    transform 240ms cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s ease,
    color 0.3s ease,
    border-color 150ms cubic-bezier(0.2, 0, 0, 1),
    box-shadow 240ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) and (pointer: fine) {
  .project-tilt-card:hover {
    box-shadow: 0 14px 32px -16px rgba(13, 13, 13, 0.28);
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-tilt-card {
    transition: none;
    transform: none !important;
    box-shadow: none !important;
  }
}
</style>
