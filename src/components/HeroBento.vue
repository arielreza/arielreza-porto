<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { currentScrollY, scrollToSection } from '@/composables/useLenis'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { HERO_MEDIA, HERO_PERSONA_STATS, LINKS, ROLES } from '@/data/portfolio'
import CvPreviewModal from './CvPreviewModal.vue'
import SwissImage from './SwissImage.vue'

const SOUNDCLOUD_API_SRC = 'https://w.soundcloud.com/player/api.js'
const SOUNDCLOUD_EMBED_SRC =
  'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/wakeupril/ngalam-adem-mix-ini-kanyab&color=%23E63900&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false'

const { prefersReducedMotion } = useReducedMotion()

const activeRole = ref('engineer')
const isDeckPlaying = ref(false)
const isCvModalOpen = ref(false)
const scIframeRef = ref(null)

// Dual-persona stats carousel & count-up state
const statsViewportRef = ref(null)
const isDraggingStats = ref(false)
const statsDragOffsetPx = ref(0)
const displayCounts = reactive(
  Object.fromEntries(
    HERO_PERSONA_STATS.flatMap((slide) => slide.metrics.map((m) => [m.id, m.value])),
  ),
)

let statsStartX = 0
let statsStartY = 0
let statsAxisLocked = null
let countRafId = null
let countDelayTimer = null

const magnetic = reactive({
  primary: { x: 0, y: 0 },
  secondary: { x: 0, y: 0 },
})

let magneticRafId = null
let pendingMagnetic = null

let scWidget = null
let isWidgetReady = false
let pendingPlayOnReady = false
let scriptLoadFailed = false

const currentRole = computed(() => ROLES[activeRole.value])

const eqBars = [
  { height: 'h-4', color: 'bg-vermilion', delay: '0.05s' },
  { height: 'h-6', color: 'bg-on-jet', delay: '0.15s' },
  { height: 'h-3', color: 'bg-vermilion', delay: '0.25s' },
  { height: 'h-5', color: 'bg-on-jet', delay: '0.10s' },
  { height: 'h-6', color: 'bg-vermilion', delay: '0.35s' },
  { height: 'h-4', color: 'bg-on-jet', delay: '0.20s' },
  { height: 'h-5', color: 'bg-vermilion', delay: '0.40s' },
  { height: 'h-6', color: 'bg-on-jet', delay: '0.12s' },
  { height: 'h-4', color: 'bg-vermilion', delay: '0.30s' },
  { height: 'h-5', color: 'bg-on-jet', delay: '0.18s' },
]

const miniEqDelays = ['0s', '0.16s', '0.08s', '0.24s']

const heroScrollProgress = computed(() => {
  if (prefersReducedMotion.value) return 0
  return Math.max(0, Math.min(1, currentScrollY.value / 500))
})

const heroLeftDepthStyle = computed(() => {
  if (prefersReducedMotion.value) return undefined
  const p = heroScrollProgress.value
  const y = (-p * 18).toFixed(2)
  const scale = (1 - p * 0.02).toFixed(4)
  const opacity = (1 - p * 0.16).toFixed(4)
  return {
    transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
    opacity,
  }
})

const portraitParallaxStyle = computed(() => {
  if (prefersReducedMotion.value) return undefined
  const p = heroScrollProgress.value
  const y = (-p * 10).toFixed(2)
  const scale = (1 - p * 0.015).toFixed(4)
  const opacity = (1 - p * 0.14).toFixed(4)
  return {
    transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
    opacity,
  }
})

const deckParallaxStyle = computed(() => {
  if (prefersReducedMotion.value) return undefined
  const p = heroScrollProgress.value
  const y = (-p * 4).toFixed(2)
  const scale = (1 - p * 0.015).toFixed(4)
  const opacity = (1 - p * 0.14).toFixed(4)
  return {
    transform: `translate3d(0, ${y}px, 0) scale(${scale})`,
    opacity,
  }
})

function magneticStyle(key) {
  if (prefersReducedMotion.value) return undefined
  const { x, y } = magnetic[key]
  return {
    transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`,
  }
}

function onMagneticMove(key, event) {
  if (prefersReducedMotion.value || event.pointerType === 'touch') return
  pendingMagnetic = {
    key,
    clientX: event.clientX,
    clientY: event.clientY,
    target: event.currentTarget,
  }
  if (!magneticRafId) {
    magneticRafId = window.requestAnimationFrame(() => {
      magneticRafId = null
      if (!pendingMagnetic) return
      const { key: btnKey, clientX, clientY, target } = pendingMagnetic
      const rect = target.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const normX = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1))
      const normY = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1))
      magnetic[btnKey].x = normX * 6
      magnetic[btnKey].y = normY * 6
    })
  }
}

function resetMagnetic(key) {
  pendingMagnetic = null
  magnetic[key].x = 0
  magnetic[key].y = 0
}

const activeStatsIndex = computed(() =>
  activeRole.value === 'selector' ? 1 : 0,
)

const statsTrackStyle = computed(() => {
  const basePct = -activeStatsIndex.value * 100
  const dx = statsDragOffsetPx.value.toFixed(2)
  return {
    transform: `translate3d(calc(${basePct}% + ${dx}px), 0, 0)`,
  }
})

function animateSlideCounts(roleId, initialDelayMs = 0) {
  const slide = HERO_PERSONA_STATS.find((s) => s.id === roleId)
  if (!slide) return

  if (countDelayTimer) {
    window.clearTimeout(countDelayTimer)
    countDelayTimer = null
  }
  if (countRafId) {
    window.cancelAnimationFrame(countRafId)
    countRafId = null
  }

  if (prefersReducedMotion.value) {
    for (const m of slide.metrics) {
      displayCounts[m.id] = m.value
    }
    return
  }

  for (const m of slide.metrics) {
    displayCounts[m.id] = 0
  }

  const runCountAnimation = () => {
    const duration = 520
    let startTime = 0

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - t, 3)

      for (const m of slide.metrics) {
        displayCounts[m.id] = Math.round(m.value * eased)
      }

      if (t < 1) {
        countRafId = window.requestAnimationFrame(step)
      } else {
        countRafId = null
      }
    }

    countRafId = window.requestAnimationFrame(step)
  }

  if (initialDelayMs > 0) {
    countDelayTimer = window.setTimeout(runCountAnimation, initialDelayMs)
  } else {
    runCountAnimation()
  }
}

function setRole(roleId) {
  if (activeRole.value === roleId) return
  activeRole.value = roleId
}

function stepStatsSlide(delta) {
  const nextIndex = (activeStatsIndex.value + delta + HERO_PERSONA_STATS.length) % HERO_PERSONA_STATS.length
  activeRole.value = HERO_PERSONA_STATS[nextIndex].id
}

function onStatsPointerDown(event) {
  if (event.target.closest('button, a')) return
  isDraggingStats.value = true
  statsAxisLocked = null
  statsStartX = event.clientX
  statsStartY = event.clientY
  statsDragOffsetPx.value = 0
  try {
    event.currentTarget.setPointerCapture?.(event.pointerId)
  } catch {
    // Ignore pointer capture errors on synthetic or cancelled pointers
  }
}

function onStatsPointerMove(event) {
  if (!isDraggingStats.value) return
  const dx = event.clientX - statsStartX
  const dy = event.clientY - statsStartY

  if (!statsAxisLocked) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return
    if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      statsAxisLocked = 'x'
    } else if (Math.abs(dy) >= 10) {
      statsAxisLocked = 'y'
      isDraggingStats.value = false
      statsDragOffsetPx.value = 0
      try {
        event.currentTarget.releasePointerCapture?.(event.pointerId)
      } catch {
        // Ignore if pointer capture is inactive
      }
      return
    } else {
      return
    }
  }

  if (statsAxisLocked !== 'x') return

  // Apply gentle edge resistance at slide boundaries
  const atFirst = activeStatsIndex.value === 0 && dx > 0
  const atLast = activeStatsIndex.value === HERO_PERSONA_STATS.length - 1 && dx < 0
  statsDragOffsetPx.value = atFirst || atLast ? dx * 0.25 : dx
}

function onStatsPointerCancel(event) {
  if (!isDraggingStats.value) return
  isDraggingStats.value = false
  statsDragOffsetPx.value = 0
  statsAxisLocked = null
  try {
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  } catch {
    // Ignore if pointer capture is inactive
  }
}

function onStatsPointerUp(event) {
  if (!isDraggingStats.value) return
  const rawDx = event.clientX - statsStartX
  const rawDy = event.clientY - statsStartY
  const dx = statsDragOffsetPx.value
  const wasHorizontalLock = statsAxisLocked === 'x'
  const stageWidth = statsViewportRef.value?.clientWidth || 600
  const threshold = Math.max(36, Math.min(64, stageWidth * 0.14))

  isDraggingStats.value = false
  statsDragOffsetPx.value = 0
  statsAxisLocked = null
  try {
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  } catch {
    // Ignore if pointer capture is inactive
  }

  if (!wasHorizontalLock) return
  if (Math.abs(rawDx) <= 36 || Math.abs(rawDx) <= Math.abs(rawDy) * 1.4) return

  if (dx < -threshold && activeStatsIndex.value < HERO_PERSONA_STATS.length - 1) {
    activeRole.value = HERO_PERSONA_STATS[activeStatsIndex.value + 1].id
  } else if (dx > threshold && activeStatsIndex.value > 0) {
    activeRole.value = HERO_PERSONA_STATS[activeStatsIndex.value - 1].id
  }
}

watch(activeRole, (roleId) => {
  animateSlideCounts(roleId, 0)
})

function loadSoundCloudApi() {
  return new Promise((resolve, reject) => {
    if (window.SC?.Widget) {
      resolve(window.SC)
      return
    }

    const existing = document.querySelector(`script[src="${SOUNDCLOUD_API_SRC}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve(window.SC), { once: true })
      existing.addEventListener('error', reject, { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = SOUNDCLOUD_API_SRC
    script.async = true
    script.onload = () => resolve(window.SC)
    script.onerror = reject
    document.head.appendChild(script)
  })
}

function initSoundCloudWidget(SC) {
  if (!scIframeRef.value || !SC?.Widget) return

  scWidget = SC.Widget(scIframeRef.value)
  const { Events } = SC.Widget

  scWidget.bind(Events.READY, () => {
    isWidgetReady = true
    if (pendingPlayOnReady) {
      pendingPlayOnReady = false
      scWidget.play()
    }
  })

  scWidget.bind(Events.PLAY, () => {
    isDeckPlaying.value = true
  })

  scWidget.bind(Events.PAUSE, () => {
    isDeckPlaying.value = false
  })

  scWidget.bind(Events.FINISH, () => {
    isDeckPlaying.value = false
  })
}

function toggleDeck() {
  if (scriptLoadFailed) {
    isDeckPlaying.value = !isDeckPlaying.value
    return
  }

  if (!scWidget || !isWidgetReady) {
    pendingPlayOnReady = !pendingPlayOnReady
    return
  }

  if (isDeckPlaying.value) {
    scWidget.pause()
  } else {
    scWidget.play()
  }
}

onMounted(async () => {
  animateSlideCounts(activeRole.value, 560)
  try {
    const SC = await loadSoundCloudApi()
    initSoundCloudWidget(SC)
  } catch {
    scriptLoadFailed = true
  }
})

onBeforeUnmount(() => {
  if (countDelayTimer) {
    window.clearTimeout(countDelayTimer)
    countDelayTimer = null
  }
  if (countRafId) {
    window.cancelAnimationFrame(countRafId)
    countRafId = null
  }
  if (magneticRafId) {
    window.cancelAnimationFrame(magneticRafId)
    magneticRafId = null
  }
  if (scWidget && window.SC?.Widget?.Events) {
    const { Events } = window.SC.Widget
    scWidget.unbind(Events.READY)
    scWidget.unbind(Events.PLAY)
    scWidget.unbind(Events.PAUSE)
    scWidget.unbind(Events.FINISH)
  }
})
</script>

<template>
  <section id="work" class="px-4 sm:px-6 scroll-mt-20 sm:scroll-mt-24">
    <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <!-- Left Main Card (7 Columns — Crisp White Surface with 1px #0D0D0D Border) -->
      <div class="lg:col-span-7 flex min-w-0 will-change-transform" :style="heroLeftDepthStyle">
        <article class="w-full min-w-0 rounded-md border border-ink dark:border-white/12 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 transition-colors duration-300 p-5 sm:p-10 flex flex-col justify-between gap-7 sm:gap-8">
        <div class="flex flex-col gap-4 sm:gap-5 min-w-0">
          <span
            class="hero-eyebrow-enter font-mono text-mono-sm text-muted tracking-wide break-words"
            style="--enter-delay: 0ms"
          >
            [ FULL-STACK DEVELOPER • OPEN-FORMAT DJ • EVENT CURATOR ]
          </span>

          <h1 class="font-display text-display-xl-mobile md:text-display-xl text-ink text-balance">
            <span class="block overflow-hidden">
              <span class="hero-line-mask block" style="--enter-delay: 100ms">
                Hi, I'm Reza — a
              </span>
            </span>
            <span class="block overflow-hidden pb-1.5 -mb-1.5">
              <span class="hero-line-mask block" style="--enter-delay: 200ms">
                <span class="underline decoration-vermilion decoration-4 underline-offset-4">
                  Full-Stack Developer
                </span>
              </span>
            </span>
            <span class="block overflow-hidden">
              <span class="hero-line-mask block" style="--enter-delay: 300ms">
                &amp; Open-Format DJ.
              </span>
            </span>
          </h1>

          <p
            class="hero-sub-enter font-body text-body-lg text-muted max-w-2xl text-pretty"
            style="--enter-delay: 400ms"
          >
            21-year-old Business Information Systems student in Malang. By day I build
            multi-tenant web apps at The Net-Werk; by night I run Nyaris Pop-Up and spin open-format
            sets with DAZED.
          </p>
        </div>

        <!-- Action Row -->
        <div class="hero-actions-enter flex flex-col gap-4" style="--enter-delay: 500ms">
          <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <a
              href="#projects"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              :style="magneticStyle('primary')"
              class="magnetic-cta inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-label text-label-lg text-on-primary whitespace-nowrap hover:bg-jet dark:hover:bg-white dark:hover:text-[#09090B]"
              @pointermove="onMagneticMove('primary', $event)"
              @pointerleave="resetMagnetic('primary')"
              @click.prevent="scrollToSection('#projects')"
            >
              <span>See Selected Work</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">south</span>
            </a>

            <button
              type="button"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              :style="magneticStyle('secondary')"
              class="magnetic-cta inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-ink dark:border-white/15 bg-card dark:bg-[#1B1B20] px-6 py-3 font-label text-label-lg text-ink whitespace-nowrap hover:bg-card-subtle dark:hover:bg-[#23232A] dark:hover:border-vermilion/60"
              @pointermove="onMagneticMove('secondary', $event)"
              @pointerleave="resetMagnetic('secondary')"
              @click="isCvModalOpen = true"
            >
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">description</span>
              <span>Preview CV</span>
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-x-5 gap-y-1 pt-2 border-t border-border-stone dark:border-white/12 font-mono text-mono-sm text-muted">
            <a
              :href="LINKS.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[44px] sm:min-h-[28px] items-center hover:text-ink transition-colors duration-state-change"
            >
              GitHub @arielreza ↗
            </a>
            <a
              :href="LINKS.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[44px] sm:min-h-[28px] items-center hover:text-ink transition-colors duration-state-change"
            >
              LinkedIn ↗
            </a>
            <a
              :href="LINKS.soundcloud"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[44px] sm:min-h-[28px] items-center hover:text-primary transition-colors duration-state-change"
            >
              SoundCloud ↗
            </a>
          </div>
        </div>
        </article>
      </div>

      <!-- Right Column (5 Columns — Stacked High-Contrast Cards with Scroll Parallax) -->
      <div class="lg:col-span-5 flex flex-col gap-5">
        <!-- Top Card: Editorial Portrait framed in Jet Black -->
        <div class="flex-1 flex will-change-transform" :style="portraitParallaxStyle">
          <article
            class="hero-bento-enter w-full rounded-md border border-ink dark:border-white/12 bg-jet dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 transition-colors duration-300 p-4 text-on-jet flex flex-col gap-3 flex-1"
            style="--enter-delay: 250ms"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="rounded-sm bg-vermilion px-2.5 py-1 font-mono text-mono-sm text-on-vermilion whitespace-nowrap">
                MALANG / JAKARTA
              </span>

              <!-- Role Switcher -->
              <div
                class="inline-flex rounded-full border border-jet-border dark:border-white/12 bg-jet-elevated dark:bg-[#1B1B20] p-1"
                role="tablist"
                aria-label="Role switcher"
              >
                <button
                  v-for="role in Object.values(ROLES)"
                  :key="role.id"
                  type="button"
                  role="tab"
                  :aria-selected="activeRole === role.id"
                  class="inline-flex min-h-[40px] sm:min-h-[32px] items-center rounded-full px-3 py-1.5 sm:py-1 font-mono text-mono-sm whitespace-nowrap transition-colors duration-state-change"
                  :class="
                    activeRole === role.id
                      ? 'bg-primary text-on-primary'
                      : 'text-jet-muted hover:text-on-jet'
                  "
                  @click="setRole(role.id)"
                >
                  {{ role.buttonLabel }}
                </button>
              </div>
            </div>

            <div class="relative overflow-hidden rounded-sm border border-jet-border dark:border-white/10 bg-jet-elevated dark:bg-[#1B1B20] flex-1 min-h-56">
              <SwissImage
                :src="HERO_MEDIA.portrait.src"
                :alt="HERO_MEDIA.portrait.alt"
                :fallback-code="HERO_MEDIA.portrait.fallbackCode"
                :fallback-label="HERO_MEDIA.portrait.fallbackLabel"
                img-class="w-full h-64 lg:h-full object-cover grayscale contrast-125 transition-transform duration-card-hover hover:scale-[1.02]"
              />
              <div class="absolute inset-x-0 bottom-0 bg-jet/90 dark:bg-[#0B0B0D]/90 border-t border-jet-border dark:border-white/10 px-3.5 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <Transition name="role-caption" mode="out-in">
                  <span
                    :key="currentRole.id"
                    class="font-mono text-[11px] sm:text-mono-sm leading-snug text-on-jet min-w-0 break-words"
                  >
                    {{ currentRole.caption }}
                  </span>
                </Transition>
                <span class="font-mono text-[11px] sm:text-mono-sm text-jet-muted tabular-nums shrink-0">AGE 21</span>
              </div>
            </div>
          </article>
        </div>

        <!-- Bottom Card: Jet Black Live Audio / DJ Deck Widget -->
        <div class="will-change-transform" :style="deckParallaxStyle">
          <article
            id="swiss-deck"
            class="hero-bento-enter rounded-md border border-ink dark:border-white/12 bg-jet dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 transition-colors duration-300 p-5 text-on-jet flex flex-col gap-4"
            :class="{ 'vinyl-paused': !isDeckPlaying }"
            style="--enter-delay: 400ms"
          >
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span
                  class="h-2 w-2 rounded-full bg-vermilion transition-opacity duration-state-change"
                  :class="isDeckPlaying ? 'opacity-100' : 'opacity-40'"
                  aria-hidden="true"
                />
                <span class="font-mono text-mono-sm text-on-jet uppercase">ON DECKS // ZA</span>
              </div>
              <button
                type="button"
                aria-label="Toggle deck audio"
                :aria-pressed="isDeckPlaying"
                class="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-1 rounded-full bg-primary px-3.5 sm:px-3 py-2 sm:py-1 font-mono text-mono-sm text-on-primary transition-colors duration-state-change hover:bg-jet-elevated dark:hover:bg-[#1B1B20]"
                @click="toggleDeck"
              >
                <span class="material-symbols-outlined text-body-md" aria-hidden="true">
                  {{ isDeckPlaying ? 'pause' : 'play_arrow' }}
                </span>
                <span>{{ isDeckPlaying ? 'PLAYING' : 'PAUSED' }}</span>
              </button>
            </div>

            <div class="flex items-start sm:items-center gap-3.5 sm:gap-4 min-w-0">
              <div class="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-full border border-jet-border dark:border-white/15 bg-jet-elevated dark:bg-[#1B1B20] p-1 overflow-hidden">
                <SwissImage
                  :src="HERO_MEDIA.deckCover.src"
                  :alt="HERO_MEDIA.deckCover.alt"
                  :fallback-code="HERO_MEDIA.deckCover.fallbackCode"
                  :compact="true"
                  img-class="vinyl-spin h-full w-full rounded-full object-cover"
                />
                <span class="absolute inset-0 m-auto h-3 w-3 rounded-full bg-jet border border-jet-border" />
              </div>
              <div class="min-w-0 flex-1 flex flex-col gap-1">
                <p class="font-display text-title-md text-on-jet leading-snug line-clamp-2 sm:line-clamp-none break-words">
                  Ngalam Adem Mix Ini Kanyab — Open Format Set
                </p>
                <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    :href="LINKS.featuredMix"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex min-h-[36px] sm:min-h-0 items-center font-mono text-[11px] sm:text-mono-sm leading-snug text-jet-muted break-words hover:text-vermilion transition-colors duration-state-change"
                  >
                    SoundCloud • Malang / Jakarta ↗
                  </a>

                  <!-- 4-Bar Live Vermilion Equalizer -->
                  <span
                    class="mini-eq inline-flex items-end gap-[2px] h-3 shrink-0"
                    :class="{ 'mini-eq-live': isDeckPlaying }"
                    aria-hidden="true"
                  >
                    <span
                      v-for="(delay, barIdx) in miniEqDelays"
                      :key="barIdx"
                      class="mini-eq-bar w-[2.5px] h-full rounded-[1px] bg-vermilion"
                      :style="{ animationDelay: delay }"
                    />
                  </span>
                </div>
              </div>
            </div>

            <!-- Hidden SoundCloud HTML5 Widget Iframe -->
            <iframe
              ref="scIframeRef"
              title="SoundCloud Audio Player — Ngalam Adem Mix Ini Kanyab"
              :src="SOUNDCLOUD_EMBED_SRC"
              allow="autoplay"
              tabindex="-1"
              aria-hidden="true"
              class="sr-only w-0 h-0 opacity-0 pointer-events-none"
            />

            <!-- Vermilion & White Equalizer Bars -->
            <div
              class="flex items-end gap-1.5 h-6 pt-2 border-t border-jet-border"
              :class="{ 'eq-paused': !isDeckPlaying }"
              aria-hidden="true"
            >
              <span
                v-for="(bar, idx) in eqBars"
                :key="idx"
                class="eq-bar flex-1 rounded-sm"
                :class="[bar.height, bar.color]"
                :style="{ animationDelay: bar.delay }"
              />
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- Full-Width Swipeable Dual-Persona Stats Bar -->
    <div class="max-w-6xl mx-auto mt-5">
      <div
        class="hero-stats-enter rounded-md border border-ink dark:border-white/12 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 transition-colors duration-300 overflow-hidden"
        style="--enter-delay: 550ms"
      >
        <!-- Stats Bar Header: Synced Persona Tabs + Arrows + Dots -->
        <div class="bg-paper dark:bg-[#0E0E11] border-b border-ink dark:border-white/12 px-3.5 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <div
            class="grid grid-cols-2 sm:inline-flex items-center gap-1 rounded-full border border-ink dark:border-white/15 bg-white dark:bg-[#1B1B20] p-1 w-full sm:w-auto"
            role="tablist"
            aria-label="Persona telemetry stats"
          >
            <button
              v-for="slide in HERO_PERSONA_STATS"
              :key="slide.id"
              type="button"
              role="tab"
              :aria-selected="activeRole === slide.id"
              class="inline-flex min-h-[40px] sm:min-h-[32px] items-center justify-center rounded-full px-2 sm:px-3 py-1.5 sm:py-1 font-mono text-[10px] sm:text-mono-sm whitespace-nowrap transition-colors duration-state-change"
              :class="
                activeRole === slide.id
                  ? 'bg-jet text-on-jet dark:bg-primary dark:text-white'
                  : 'text-muted hover:text-ink'
              "
              @click="setRole(slide.id)"
            >
              {{ slide.tabLabel }}
            </button>
          </div>

          <div class="flex items-center justify-between sm:justify-end gap-3">
            <span class="font-mono text-[10.5px] sm:text-[11px] text-muted">
              SWIPE / DRAG
            </span>

            <div class="flex items-center gap-2.5 sm:gap-3">
              <!-- Pagination Dots -->
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <button
                  v-for="slide in HERO_PERSONA_STATS"
                  :key="`dot-${slide.id}`"
                  type="button"
                  tabindex="-1"
                  class="h-1.5 rounded-full transition-all duration-state-change"
                  :class="
                    activeRole === slide.id
                      ? 'w-5 bg-vermilion'
                      : 'w-1.5 bg-border-stone dark:bg-white/20 hover:bg-muted'
                  "
                  @click="setRole(slide.id)"
                />
              </div>

              <!-- Prev / Next Arrows -->
              <div class="inline-flex items-center gap-1.5 sm:gap-1">
                <button
                  type="button"
                  aria-label="Previous persona stats"
                  class="h-10 w-10 sm:h-8 sm:w-8 rounded-full border border-border-stone dark:border-white/15 bg-white dark:bg-[#1B1B20] text-ink flex items-center justify-center transition-colors duration-state-change hover:border-ink hover:bg-jet hover:text-on-jet dark:hover:bg-vermilion dark:hover:text-white dark:hover:border-vermilion"
                  @click="stepStatsSlide(-1)"
                >
                  <span class="material-symbols-outlined text-body-md" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Next persona stats"
                  class="h-10 w-10 sm:h-8 sm:w-8 rounded-full border border-border-stone dark:border-white/15 bg-white dark:bg-[#1B1B20] text-ink flex items-center justify-center transition-colors duration-state-change hover:border-ink hover:bg-jet hover:text-on-jet dark:hover:bg-vermilion dark:hover:text-white dark:hover:border-vermilion"
                  @click="stepStatsSlide(1)"
                >
                  <span class="material-symbols-outlined text-body-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Swipeable Carousel Viewport -->
        <div
          ref="statsViewportRef"
          class="overflow-hidden select-none touch-pan-y"
          :class="isDraggingStats ? 'cursor-grabbing' : 'cursor-grab'"
          role="region"
          aria-label="Dual-persona performance metrics carousel"
          @pointerdown="onStatsPointerDown"
          @pointermove="onStatsPointerMove"
          @pointerup="onStatsPointerUp"
          @pointercancel="onStatsPointerCancel"
        >
          <div
            class="flex w-full will-change-transform"
            :class="{ 'stats-track-smooth': !isDraggingStats }"
            :style="statsTrackStyle"
          >
            <div
              v-for="slide in HERO_PERSONA_STATS"
              :key="slide.id"
              class="w-full shrink-0 grid grid-cols-2 md:grid-cols-3 gap-px bg-ink/15 dark:bg-white/12"
            >
              <div
                v-for="(metric, metricIdx) in slide.metrics"
                :key="metric.id"
                class="p-4 sm:p-6 md:p-7 flex flex-col justify-between gap-1.5 sm:gap-2 bg-white dark:bg-[#131316] transition-colors duration-state-change hover:bg-paper/60 dark:hover:bg-[#19191E] min-w-0"
                :class="{ 'col-span-2 md:col-span-1': slide.metrics.length % 2 === 1 && metricIdx === slide.metrics.length - 1 }"
              >
                <p class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink tabular-nums">
                  {{ displayCounts[metric.id] }}<span class="text-vermilion">{{ metric.suffix }}</span>
                </p>
                <div class="flex flex-col gap-1 min-w-0">
                  <p class="font-mono text-[11px] sm:text-mono-sm font-semibold text-ink tracking-wide uppercase break-words">
                    {{ metric.label }}
                  </p>
                  <p class="font-body text-body-sm text-muted text-pretty break-words">
                    {{ metric.subcaption }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <CvPreviewModal
      :open="isCvModalOpen"
      :pdf-url="LINKS.cvPath"
      :download-name="LINKS.cvFilename"
      @close="isCvModalOpen = false"
    />
  </section>
</template>

<style scoped>
@keyframes heroSlideFade {
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes heroLineRise {
  from {
    transform: translate3d(0, 105%, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes heroBlurFade {
  from {
    opacity: 0;
    filter: blur(6px);
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    filter: blur(0px);
    transform: translate3d(0, 0, 0);
  }
}

@keyframes heroActionsPop {
  from {
    opacity: 0;
    transform: translate3d(0, 16px, 0) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes heroBentoIn {
  from {
    opacity: 0;
    transform: translate3d(0, 36px, 0) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes miniEqPulse {
  0%,
  100% {
    transform: scaleY(0.28);
  }
  50% {
    transform: scaleY(1);
  }
}

.hero-eyebrow-enter {
  opacity: 0;
  animation: heroSlideFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--enter-delay, 0ms);
}

.hero-line-mask {
  transform: translate3d(0, 105%, 0);
  animation: heroLineRise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--enter-delay, 100ms);
}

.hero-sub-enter {
  opacity: 0;
  filter: blur(6px);
  transform: translate3d(0, 18px, 0);
  animation: heroBlurFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--enter-delay, 400ms);
}

.hero-actions-enter {
  opacity: 0;
  transform: translate3d(0, 16px, 0) scale(0.97);
  animation: heroActionsPop 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--enter-delay, 500ms);
}

.hero-bento-enter {
  opacity: 0;
  transform: translate3d(0, 36px, 0) scale(0.96);
  animation: heroBentoIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--enter-delay, 250ms);
}

.hero-stats-enter {
  opacity: 0;
  transform: translate3d(0, 24px, 0) scale(0.98);
  animation: heroBentoIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--enter-delay, 550ms);
}

.stats-track-smooth {
  transition: transform 520ms cubic-bezier(0.16, 1, 0.3, 1);
}

.magnetic-cta {
  will-change: transform;
  transition:
    transform 180ms cubic-bezier(0.16, 1, 0.3, 1),
    background-color 150ms cubic-bezier(0.2, 0, 0, 1),
    border-color 150ms cubic-bezier(0.2, 0, 0, 1);
}

.mini-eq-bar {
  transform-origin: bottom;
  animation: miniEqPulse 1.45s ease-in-out infinite;
  opacity: 0.75;
}

.mini-eq-live .mini-eq-bar {
  animation-duration: 0.44s;
  opacity: 1;
}

.role-caption-enter-active,
.role-caption-leave-active {
  transition: opacity 140ms cubic-bezier(0.2, 0, 0, 1), transform 140ms cubic-bezier(0.2, 0, 0, 1);
}

.role-caption-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.role-caption-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .hero-eyebrow-enter,
  .hero-line-mask,
  .hero-sub-enter,
  .hero-actions-enter,
  .hero-bento-enter,
  .hero-stats-enter,
  .mini-eq-bar {
    animation: none !important;
    opacity: 1 !important;
    filter: none !important;
    transform: none !important;
  }

  .magnetic-cta,
  .stats-track-smooth,
  .role-caption-enter-active,
  .role-caption-leave-active {
    transition: none;
    transform: none !important;
  }
}
</style>
