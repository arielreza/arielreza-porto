<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { FAVORITE_ALBUMS, HEATMAP_BLOCKS, LINKS } from '@/data/portfolio'
import AlbumPreviewModal from './AlbumPreviewModal.vue'
import MuJerseyCard from './MuJerseyCard.vue'
import SwissImage from './SwissImage.vue'

const GITHUB_CONTRIBUTIONS_API =
  'https://github-contributions-api.jogruber.de/v4/arielreza?y=last'

const { prefersReducedMotion } = useReducedMotion()

const favoriteAlbums = reactive(
  FAVORITE_ALBUMS.map((album) => ({
    ...album,
    tiltX: 0,
    tiltY: 0,
  })),
)
const selectedAlbum = ref(null)

let albumTiltRafId = null
let pendingAlbumTilt = null

const heatmapBlocks = ref(
  HEATMAP_BLOCKS.map((block) => ({
    id: block.id,
    count: block.commits,
    date: null,
    colorIndex: block.level,
  })),
)
const hoveredBlock = ref(null)
const totalContributions = ref(482)
const isLiveData = ref(false)

let fetchController = null

const levelClasses = [
  'bg-jet-elevated border border-jet-border',
  'bg-ink-stone',
  'bg-primary',
  'bg-vermilion',
]

function mapApiLevel(level) {
  if (level <= 0) return 0
  if (level === 1) return 1
  if (level <= 3) return 2
  return 3
}

const heatmapStatusText = computed(() => {
  if (hoveredBlock.value) {
    if (hoveredBlock.value.date) {
      return `${hoveredBlock.value.count} contributions on ${hoveredBlock.value.date}`
    }
    return `${hoveredBlock.value.count} commits • Block #${hoveredBlock.value.id}`
  }

  if (isLiveData.value) {
    return `${totalContributions.value} contributions (last 12m) • LIVE`
  }

  return '482 contributions • Vermilion & Stone'
})

function blockLabel(block) {
  if (block.date) {
    return `${block.count} contributions on ${block.date}`
  }
  return `${block.count} commits on block ${block.id}`
}

function albumTiltStyle(album) {
  if (prefersReducedMotion.value) return undefined
  return {
    transform: `perspective(600px) translate3d(0, 0, 0) rotateX(${album.tiltX.toFixed(2)}deg) rotateY(${album.tiltY.toFixed(2)}deg)`,
  }
}

function onAlbumPointerMove(album, event) {
  if (prefersReducedMotion.value || event.pointerType === 'touch') return
  pendingAlbumTilt = {
    album,
    clientX: event.clientX,
    clientY: event.clientY,
    target: event.currentTarget,
  }
  if (!albumTiltRafId) {
    albumTiltRafId = window.requestAnimationFrame(() => {
      albumTiltRafId = null
      if (!pendingAlbumTilt) return
      const { album: targetAlbum, clientX, clientY, target } = pendingAlbumTilt
      const rect = target.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1))
      targetAlbum.tiltX = -ny * 8
      targetAlbum.tiltY = nx * 10
    })
  }
}

function resetAlbumTilt(album) {
  pendingAlbumTilt = null
  album.tiltX = 0
  album.tiltY = 0
}

function openAlbumModal(album) {
  selectedAlbum.value = album
}

async function fetchGitHubContributions() {
  fetchController = new AbortController()

  try {
    const response = await fetch(GITHUB_CONTRIBUTIONS_API, {
      signal: fetchController.signal,
    })
    if (!response.ok) return

    const data = await response.json()
    if (!Array.isArray(data?.contributions) || data.contributions.length === 0) {
      return
    }

    const recentDays = data.contributions.slice(-80)
    heatmapBlocks.value = recentDays.map((day, idx) => ({
      id: idx + 1,
      count: typeof day.count === 'number' ? day.count : 0,
      date: day.date || null,
      colorIndex: mapApiLevel(Number(day.level) || 0),
    }))

    const fallbackSum = data.contributions.reduce(
      (sum, day) => sum + (typeof day.count === 'number' ? day.count : 0),
      0,
    )
    totalContributions.value =
      typeof data.total?.lastYear === 'number' ? data.total.lastYear : fallbackSum
    isLiveData.value = true
  } catch {
    // Keep static 80-block fallback silently when offline or aborted
  }
}

onMounted(() => {
  fetchGitHubContributions()
})

onBeforeUnmount(() => {
  if (albumTiltRafId) {
    window.cancelAnimationFrame(albumTiltRafId)
    albumTiltRafId = null
  }
  if (fetchController) {
    fetchController.abort()
    fetchController = null
  }
})
</script>

<template>
  <section id="b-side" class="w-full bg-jet dark:bg-[#0E0E11] text-on-jet py-14 sm:py-20 px-4 sm:px-6 border-y border-ink dark:border-white/12 scroll-mt-20 sm:scroll-mt-24">
    <div class="max-w-6xl mx-auto flex flex-col gap-10">
      <div class="flex flex-col gap-5">
        <div v-reveal class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="font-mono text-mono-sm text-vermilion uppercase">
              03 // THE B-SIDE — ROTATION, SPORTS &amp; COMMITS
            </span>
            <h2 class="font-display text-display-lg-mobile md:text-display-lg text-on-jet mt-2">
              A museum of me. Late nights, vinyl &amp; small obsessions.
            </h2>
          </div>
          <span class="font-mono text-mono-sm text-jet-muted">PHYSICAL &amp; DIGITAL PINS</span>
        </div>
        <span v-reveal="100" class="reveal-line block h-px w-full bg-jet-border" aria-hidden="true" />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Left Board: Favorite Albums Rotation & Sets -->
        <div
          v-reveal="90"
          class="lg:col-span-6 min-w-0 rounded-md border border-jet-border dark:border-white/12 bg-jet-elevated dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] p-4 sm:p-6 flex flex-col gap-5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="rounded-sm bg-vermilion px-2.5 py-0.5 font-mono text-mono-sm text-on-vermilion">
              ON ROTATION // FAVORITE ALBUMS
            </span>
            <span class="font-mono text-mono-sm text-jet-muted">CLICK FOR 360° VIEW</span>
          </div>

          <!-- 2x2 Large Square Vinyl Sleeve Grid -->
          <div class="grid grid-cols-2 gap-3 sm:gap-4">
            <div
              v-for="(album, idx) in favoriteAlbums"
              :key="album.id"
              v-reveal="90 + idx * 85"
            >
              <button
                type="button"
                :title="`${album.title} — ${album.subtitle} (Click for 360° preview)`"
                :style="albumTiltStyle(album)"
                class="group album-tilt-card w-full rounded-sm border border-jet-border dark:border-white/12 hover:border-vermilion dark:hover:border-vermilion/60 bg-jet dark:bg-[#0B0B0D] p-3 sm:p-3.5 flex flex-col gap-3 text-left cursor-pointer transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-vermilion"
                @pointermove="onAlbumPointerMove(album, $event)"
                @pointerleave="resetAlbumTilt(album)"
                @click="openAlbumModal(album)"
              >
                <!-- Interactive Square Sleeve + Hover Peek-Out 12" Vinyl Stage -->
                <span class="relative block w-full aspect-square">
                  <!-- Hidden / Hover Peek-Out 12-inch Black Vinyl Record -->
                  <span
                    class="vinyl-slide-wrapper absolute left-[10%] top-[10%] w-[80%] aspect-square pointer-events-none translate-x-0 translate-y-0 opacity-0 group-hover:translate-x-[13%] group-hover:-translate-y-[10%] group-hover:opacity-100 group-focus-visible:translate-x-[13%] group-focus-visible:-translate-y-[10%] group-focus-visible:opacity-100"
                    aria-hidden="true"
                  >
                    <span class="vinyl-disc-spin relative flex h-full w-full items-center justify-center rounded-full bg-[#0B0B0B] border border-white/15 shadow-[0_14px_26px_rgba(0,0,0,0.75)] overflow-hidden">
                      <!-- Glossy Vinyl Light Reflection -->
                      <span
                        class="absolute inset-0 rounded-full opacity-55"
                        style="
                          background: conic-gradient(
                            from 35deg,
                            transparent 0deg,
                            rgba(255, 255, 255, 0.16) 28deg,
                            transparent 62deg,
                            transparent 180deg,
                            rgba(255, 255, 255, 0.14) 208deg,
                            transparent 245deg,
                            transparent 360deg
                          );
                        "
                      />
                      <!-- Concentric Groove Rings -->
                      <span class="absolute inset-[7%] rounded-full border border-white/10" />
                      <span class="absolute inset-[14%] rounded-full border border-white/[0.06]" />
                      <span class="absolute inset-[22%] rounded-full border border-white/10" />
                      <span class="absolute inset-[29%] rounded-full border border-white/[0.06]" />

                      <!-- Center Label Showing Album Art / Monogram -->
                      <span class="relative z-10 h-[35%] w-[35%] rounded-full border border-white/25 bg-primary overflow-hidden flex items-center justify-center shadow-inner">
                        <SwissImage
                          :src="album.image"
                          :alt="`${album.subtitle} vinyl center label`"
                          :fallback-code="album.initials"
                          :compact="true"
                          img-class="h-full w-full object-cover"
                        />
                        <span class="absolute h-2.5 w-2.5 rounded-full bg-jet border border-white/40" />
                      </span>
                    </span>
                  </span>

                  <!-- Tactile Square Vinyl Cover Sleeve -->
                  <span class="vinyl-jacket relative z-10 block h-full w-full origin-bottom-left rounded-sm border border-jet-border bg-jet-elevated overflow-hidden shadow-[0_12px_24px_rgba(0,0,0,0.55)] border-l-2 border-l-white/15 ring-1 ring-inset ring-white/15 scale-100 group-hover:scale-[0.82] group-focus-visible:scale-[0.82]">
                    <SwissImage
                      :src="album.image"
                      :alt="`${album.title} — ${album.subtitle}`"
                      :fallback-code="album.initials"
                      :fallback-label="album.subtitle.toUpperCase()"
                      img-class="h-full w-full object-cover"
                    />
                    <!-- Left Spine Crease & Subtle Paper Highlight -->
                    <span
                      class="pointer-events-none absolute inset-y-0 left-1.5 w-px bg-white/10"
                      aria-hidden="true"
                    />
                    <span
                      class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10"
                      aria-hidden="true"
                    />
                  </span>
                </span>

                <!-- Artist & Album Title Underneath -->
                <span class="block min-w-0">
                  <span class="block font-display text-title-md text-on-jet truncate">
                    {{ album.title }}
                  </span>
                  <span class="block font-mono text-mono-sm text-jet-muted truncate mt-0.5 transition-colors duration-state-change group-hover:text-vermilion">
                    {{ album.subtitle }}
                  </span>
                </span>
              </button>
            </div>
          </div>

          <!-- SoundCloud Mix Card -->
          <a
            :href="LINKS.soundcloud"
            target="_blank"
            rel="noopener noreferrer"
            class="group rounded-sm border border-jet-border dark:border-white/12 bg-jet dark:bg-[#0B0B0D] p-4 flex items-start sm:items-center justify-between gap-3 sm:gap-4 transition-colors duration-state-change hover:border-vermilion dark:hover:border-vermilion/60"
          >
            <div class="flex items-start sm:items-center gap-3 min-w-0">
              <span class="h-10 w-10 shrink-0 rounded-full bg-primary text-on-primary flex items-center justify-center transition-colors duration-state-change group-hover:bg-vermilion group-hover:text-on-vermilion">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">album</span>
              </span>
              <div class="min-w-0">
                <p class="font-display text-title-md text-on-jet truncate">
                  ZA — SoundCloud
                </p>
                <p class="font-mono text-[11px] sm:text-mono-sm text-jet-muted leading-snug break-words mt-0.5">
                  Open Format • R&amp;B, Hip-Hop, EDM, House &amp; Baile Funk
                </p>
              </div>
            </div>
            <span class="font-mono text-mono-sm text-vermilion shrink-0 pt-0.5 sm:pt-0">MIX ↗</span>
          </a>
        </div>

        <!-- Right Board: Culture & GitHub Activity -->
        <div
          v-reveal="180"
          class="lg:col-span-6 min-w-0 rounded-md border border-jet-border dark:border-white/12 bg-jet-elevated dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] p-4 sm:p-6 flex flex-col gap-5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-mono-sm text-on-jet">CULTURE &amp; GITHUB ACTIVITY</span>
            <a
              :href="LINKS.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[44px] sm:min-h-0 items-center font-mono text-mono-sm text-jet-muted hover:text-vermilion transition-colors duration-state-change"
            >
              @ARIELREZA ↗
            </a>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <!-- Interactive 3D Manchester United Jersey Card -->
            <MuJerseyCard />

            <!-- Photography Polaroid Frame -->
            <a
              :href="LINKS.instagramNyaris"
              target="_blank"
              rel="noopener noreferrer"
              class="group rounded-sm border border-jet-border dark:border-white/15 bg-white dark:bg-[#18181C] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 p-3 text-[#0D0D0D] dark:text-[#F5F3EE] flex flex-col justify-between transition-all duration-card-hover hover:-translate-y-0.5"
            >
              <div class="w-full flex-1 min-h-32 overflow-hidden rounded-sm bg-jet-elevated dark:bg-[#0B0B0D]">
                <SwissImage
                  src="/images/nyaris-popup.jpg"
                  alt="Malang pop-up market night"
                  fallback-code="35mm"
                  fallback-label="NYARIS POP-UP"
                  img-class="w-full h-full object-cover rounded-sm transition-transform duration-card-hover group-hover:scale-105"
                />
              </div>
              <div class="mt-2.5 flex items-center justify-between font-mono text-mono-sm text-[#0D0D0D] dark:text-[#F5F3EE]">
                <span class="group-hover:text-primary transition-colors duration-state-change">
                  @nyaris.popup ↗
                </span>
                <span class="text-primary">35mm</span>
              </div>
            </a>
          </div>

          <!-- GitHub Contribution Grid (Signal Red-Orange #E63900 & Warm Stone — 80 reactive blocks) -->
          <div class="rounded-sm border border-jet-border dark:border-white/12 bg-jet dark:bg-[#0B0B0D] p-3.5 sm:p-4 flex flex-col gap-3 min-w-0">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <a
                :href="LINKS.github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[44px] sm:min-h-0 items-center font-mono text-mono-sm text-on-jet hover:text-vermilion transition-colors duration-state-change break-all sm:break-normal"
              >
                github.com/arielreza ↗
              </a>
              <div class="flex items-center gap-1.5 font-mono text-mono-sm text-jet-muted shrink-0">
                <span>Less</span>
                <span class="h-2.5 w-2.5 rounded-sm bg-jet-elevated border border-jet-border" />
                <span class="h-2.5 w-2.5 rounded-sm bg-ink-stone" />
                <span class="h-2.5 w-2.5 rounded-sm bg-primary" />
                <span class="h-2.5 w-2.5 rounded-sm bg-vermilion" />
                <span>More</span>
              </div>
            </div>

            <div
              class="relative grid gap-1 sm:gap-1.5"
              style="grid-template-columns: repeat(16, minmax(0, 1fr))"
              role="grid"
              aria-label="GitHub contribution heatmap"
            >
              <button
                v-for="block in heatmapBlocks"
                :key="block.id"
                type="button"
                class="h-3 sm:h-3.5 w-full rounded-sm transition-transform duration-state-change hover:scale-125 focus-visible:scale-125 focus-visible:outline focus-visible:outline-1 focus-visible:outline-vermilion"
                :class="levelClasses[block.colorIndex]"
                :aria-label="blockLabel(block)"
                :title="blockLabel(block)"
                @mouseenter="hoveredBlock = block"
                @mouseleave="hoveredBlock = null"
                @focus="hoveredBlock = block"
                @blur="hoveredBlock = null"
              />
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-jet-muted pt-1 border-t border-jet-border">
              <span class="tabular-nums">{{ heatmapStatusText }}</span>
              <span class="text-vermilion">COMMITS</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <AlbumPreviewModal :album="selectedAlbum" @close="selectedAlbum = null" />
  </section>
</template>

<style scoped>
.album-tilt-card {
  will-change: transform;
  transition:
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 150ms cubic-bezier(0.2, 0, 0, 1);
}

.vinyl-slide-wrapper,
.vinyl-jacket {
  will-change: transform, opacity;
  transition:
    transform 460ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 300ms cubic-bezier(0.16, 1, 0.3, 1);
}

.group:focus-visible .vinyl-disc-spin {
  animation: spinVinyl 8s linear infinite;
}

@media (hover: hover) and (pointer: fine) {
  .group:hover .vinyl-disc-spin {
    animation: spinVinyl 8s linear infinite;
  }
}

@media (prefers-reduced-motion: reduce) {
  .album-tilt-card,
  .vinyl-slide-wrapper,
  .vinyl-jacket {
    transition: none;
    transform: none !important;
  }

  .group:hover .vinyl-disc-spin,
  .group:focus-visible .vinyl-disc-spin {
    animation: none !important;
  }
}
</style>
