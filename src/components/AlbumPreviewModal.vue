<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { pauseLenis, resumeLenis } from '@/composables/useLenis'
import { useReducedMotion } from '@/composables/useReducedMotion'
import SwissImage from './SwissImage.vue'

const props = defineProps({
  album: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const { prefersReducedMotion } = useReducedMotion()

const closeBtnRef = ref(null)
const isAutoSpinning = ref(false)
const isDragging = ref(false)
const rotX = ref(6)
const rotY = ref(-18)

let dragStartX = 0
let dragStartY = 0
let baseRotX = 6
let baseRotY = -18
let spinRafId = null
let lastFrameTime = 0
let previousBodyOverflow = ''

const isOpen = computed(() => Boolean(props.album))

const normalizedRotY = computed(() => ((rotY.value % 360) + 360) % 360)

const isBackFacing = computed(
  () => normalizedRotY.value > 90 && normalizedRotY.value < 270,
)

const vinylOrbitStyle = computed(() => ({
  transform: `translate3d(0, -50%, ${isBackFacing.value ? '14px' : '-14px'})`,
}))

const sleeveTransformStyle = computed(() => {
  if (prefersReducedMotion.value) {
    const snappedY = Math.round(rotY.value / 180) * 180
    return { transform: `rotateY(${snappedY}deg)` }
  }
  return {
    transform: `perspective(1000px) translate3d(0, 0, 0) rotateX(${rotX.value.toFixed(2)}deg) rotateY(${rotY.value.toFixed(2)}deg)`,
  }
})

function closeModal() {
  emit('close')
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    event.preventDefault()
    closeModal()
  }
}

function stepSpin(timestamp) {
  if (!isAutoSpinning.value || !isOpen.value || prefersReducedMotion.value) {
    spinRafId = null
    return
  }
  if (!lastFrameTime) lastFrameTime = timestamp
  const deltaSec = Math.min((timestamp - lastFrameTime) / 1000, 0.05)
  lastFrameTime = timestamp

  if (!isDragging.value) {
    rotY.value = (rotY.value + deltaSec * 42) % 360
  }
  spinRafId = window.requestAnimationFrame(stepSpin)
}

function startSpinLoop() {
  if (prefersReducedMotion.value || spinRafId) return
  lastFrameTime = 0
  spinRafId = window.requestAnimationFrame(stepSpin)
}

function stopSpinLoop() {
  if (spinRafId) {
    window.cancelAnimationFrame(spinRafId)
    spinRafId = null
  }
}

function toggleAutoSpin() {
  if (prefersReducedMotion.value) {
    rotY.value = rotY.value % 360 === 180 ? 0 : 180
    return
  }
  isAutoSpinning.value = !isAutoSpinning.value
}

function resetAngle() {
  isAutoSpinning.value = false
  rotX.value = 6
  rotY.value = -18
}

function flipSleeve() {
  isAutoSpinning.value = false
  const normalized = ((rotY.value % 360) + 360) % 360
  rotX.value = 4
  rotY.value = normalized > 90 && normalized < 270 ? 0 : 180
}

function onPointerDown(event) {
  isDragging.value = true
  isAutoSpinning.value = false
  dragStartX = event.clientX
  dragStartY = event.clientY
  baseRotX = rotX.value
  baseRotY = rotY.value
  event.currentTarget.setPointerCapture?.(event.pointerId)
}

function onPointerMove(event) {
  if (!isDragging.value) return
  const dx = event.clientX - dragStartX
  const dy = event.clientY - dragStartY
  rotY.value = baseRotY + dx * 0.75
  if (!prefersReducedMotion.value) {
    rotX.value = Math.max(-24, Math.min(24, baseRotX - dy * 0.35))
  }
}

function onPointerUp(event) {
  if (isDragging.value) {
    isDragging.value = false
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  }
}

function lockScroll() {
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  pauseLenis()
}

function unlockScroll() {
  document.body.style.overflow = previousBodyOverflow
  resumeLenis()
}

watch(isAutoSpinning, (spinning) => {
  if (spinning && isOpen.value) {
    startSpinLoop()
  } else {
    stopSpinLoop()
  }
})

watch(
  () => props.album,
  async (album) => {
    if (album) {
      rotX.value = 6
      rotY.value = -18
      isAutoSpinning.value = !prefersReducedMotion.value
      lockScroll()
      window.addEventListener('keydown', handleKeydown)
      await nextTick()
      closeBtnRef.value?.focus()
    } else {
      isAutoSpinning.value = false
      stopSpinLoop()
      unlockScroll()
      window.removeEventListener('keydown', handleKeydown)
    }
  },
)

onBeforeUnmount(() => {
  stopSpinLoop()
  if (isOpen.value) {
    unlockScroll()
  }
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="album-modal">
      <div
        v-if="album"
        data-lenis-prevent
        class="fixed inset-0 z-[60] flex items-center justify-center bg-jet/80 backdrop-blur-sm p-3 sm:p-6"
        @click.self="closeModal"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="album-modal-title"
          class="album-modal-panel w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-md border border-jet dark:border-white/15 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] shadow-2xl flex flex-col"
        >
          <!-- Header Bar -->
          <div class="bg-paper dark:bg-[#0E0E11] border-b border-jet dark:border-white/12 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <span class="font-mono text-mono-sm text-ink uppercase tracking-wide">
              THE B-SIDE // 360° VINYL INSPECTION
            </span>

            <button
              ref="closeBtnRef"
              type="button"
              aria-label="Close album preview"
              class="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-1 rounded-full border border-jet dark:border-white/15 bg-jet dark:bg-[#1B1B20] px-3.5 py-1.5 font-mono text-mono-sm text-on-jet dark:text-ink whitespace-nowrap transition-colors duration-state-change hover:bg-primary hover:border-primary dark:hover:bg-vermilion dark:hover:border-vermilion dark:hover:text-white"
              @click="closeModal"
            >
              <span>Close [ESC]</span>
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <!-- Content Grid -->
          <div class="grid grid-cols-1 md:grid-cols-12">
            <!-- Left: 3D Sleeve & Vinyl Stage -->
            <div class="md:col-span-7 bg-jet dark:bg-[#0B0B0D] text-on-jet p-6 flex flex-col justify-between gap-5 relative overflow-hidden">
              <div
                class="absolute inset-0 opacity-20 pointer-events-none"
                style="
                  background-image:
                    linear-gradient(to right, #2e2e2e 1px, transparent 1px),
                    linear-gradient(to bottom, #2e2e2e 1px, transparent 1px);
                  background-size: 24px 24px;
                "
                aria-hidden="true"
              />

              <div class="relative flex items-center justify-between font-mono text-mono-sm text-jet-muted">
                <span>DRAG TO ROTATE 360°</span>
                <span class="text-vermilion tabular-nums">{{ Math.round(((rotY % 360) + 360) % 360) }}°</span>
              </div>

              <!-- 3D Drag Surface -->
              <div
                class="relative min-h-[19rem] sm:min-h-[21rem] py-6 px-2 flex items-center justify-center select-none touch-pan-y"
                :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
                @pointerdown="onPointerDown"
                @pointermove="onPointerMove"
                @pointerup="onPointerUp"
                @pointercancel="onPointerUp"
              >
                <div
                  class="album-3d relative w-64 sm:w-72 h-56 sm:h-60 flex items-center"
                  :class="{ 'album-smooth': !isDragging && !isAutoSpinning }"
                  :style="sleeveTransformStyle"
                >
                  <!-- Vinyl LP Record Peeking Out Behind Active Sleeve Face -->
                  <div
                    class="vinyl-lp-orbit absolute right-0 top-1/2 h-48 w-48 sm:h-52 sm:w-52 pointer-events-none"
                    :style="vinylOrbitStyle"
                  >
                    <div
                      class="relative h-full w-full rounded-full border border-jet-border bg-jet-elevated shadow-2xl flex items-center justify-center"
                      :class="{ 'vinyl-spin': isAutoSpinning && !prefersReducedMotion }"
                    >
                      <!-- Concentric Grooves -->
                      <span class="absolute inset-2 rounded-full border border-jet-border/70" />
                      <span class="absolute inset-4 rounded-full border border-jet-border/50" />
                      <span class="absolute inset-7 rounded-full border border-jet-border/60" />
                      <span class="absolute inset-10 rounded-full border border-jet-border/50" />
                      <!-- Center Label -->
                      <span class="relative h-14 w-14 rounded-full bg-primary border border-jet flex items-center justify-center">
                        <span class="font-mono text-mono-sm font-semibold text-on-primary">
                          {{ album.initials }}
                        </span>
                        <span class="absolute h-3 w-3 rounded-full bg-jet border border-jet-border" />
                      </span>
                    </div>
                  </div>

                  <!-- 3D Album Sleeve Box -->
                  <div class="sleeve-box relative z-10 h-52 w-52 sm:h-56 sm:w-56">
                    <!-- Front Cover -->
                    <div class="sleeve-face sleeve-front absolute inset-0 rounded-sm border border-jet-border bg-jet-elevated overflow-hidden shadow-2xl">
                      <SwissImage
                        :src="album.image"
                        :alt="`${album.title} — ${album.subtitle}`"
                        :fallback-code="album.initials"
                        :fallback-label="album.subtitle.toUpperCase()"
                        img-class="w-full h-full object-cover pointer-events-none"
                      />
                      <div class="absolute inset-x-0 bottom-0 bg-jet/85 border-t border-jet-border px-3 py-2">
                        <p class="font-display text-body-sm font-semibold text-on-jet truncate">
                          {{ album.subtitle }}
                        </p>
                        <p class="font-mono text-[11px] text-jet-muted truncate">
                          {{ album.title }} • {{ album.year }}
                        </p>
                      </div>
                    </div>

                    <!-- Back Cover (180deg) -->
                    <div class="sleeve-face sleeve-back absolute inset-0 rounded-sm border border-jet-border bg-jet-elevated p-4 sm:p-5 overflow-hidden flex flex-col justify-between gap-2 shadow-2xl">
                      <div class="flex items-center justify-between gap-2 border-b border-jet-border pb-2 shrink-0">
                        <span class="font-mono text-[10px] sm:text-[11px] text-vermilion truncate">SIDE B // LINER NOTE</span>
                        <span class="font-mono text-[10px] sm:text-[11px] text-jet-muted tabular-nums shrink-0">{{ album.year }}</span>
                      </div>
                      <p class="font-body text-xs sm:text-body-sm text-on-jet-elevated text-pretty leading-relaxed overflow-y-auto break-words">
                        “{{ album.note }}”
                      </p>
                      <div class="flex items-center justify-between gap-2 border-t border-jet-border pt-2 font-mono text-[10px] sm:text-[11px] text-jet-muted shrink-0">
                        <span class="truncate">ARIELREZA CRATE</span>
                        <span class="text-on-jet shrink-0">{{ album.initials }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 3D Controls -->
              <div class="relative flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-jet-border">
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    :aria-pressed="isAutoSpinning"
                    class="inline-flex min-h-[44px] sm:min-h-[32px] items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-mono-sm transition-colors duration-state-change"
                    :class="
                      isAutoSpinning
                        ? 'border-vermilion bg-vermilion text-on-vermilion'
                        : 'border-jet-border bg-jet-elevated text-on-jet hover:border-vermilion'
                    "
                    @click="toggleAutoSpin"
                  >
                    <span class="material-symbols-outlined text-body-md" aria-hidden="true">360</span>
                    <span>{{ prefersReducedMotion ? 'FLIP' : isAutoSpinning ? 'SPINNING' : 'AUTO-SPIN' }}</span>
                  </button>

                  <button
                    type="button"
                    class="inline-flex min-h-[44px] sm:min-h-[32px] items-center gap-1 rounded-full border border-jet-border bg-jet-elevated px-3 py-1 font-mono text-mono-sm text-jet-muted transition-colors duration-state-change hover:border-on-jet hover:text-on-jet"
                    @click="flipSleeve"
                  >
                    FLIP SLEEVE
                  </button>
                </div>

                <button
                  type="button"
                  class="inline-flex min-h-[44px] sm:min-h-0 items-center font-mono text-mono-sm text-jet-muted hover:text-vermilion transition-colors duration-state-change"
                  @click="resetAngle"
                >
                  RESET
                </button>
              </div>
            </div>

            <!-- Right: Album Notes & Streaming CTA -->
            <div class="md:col-span-5 bg-white dark:bg-[#131316] p-6 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-jet dark:border-white/12">
              <div class="flex flex-col gap-4">
                <div class="flex items-center justify-between gap-2">
                  <span class="rounded-sm bg-vermilion-soft px-2.5 py-1 font-mono text-mono-sm text-on-vermilion-soft">
                    ON ROTATION
                  </span>
                  <span class="font-mono text-mono-sm text-muted tabular-nums">{{ album.year }}</span>
                </div>

                <div>
                  <h3 id="album-modal-title" class="font-display text-headline-md text-ink text-balance">
                    {{ album.subtitle }}
                  </h3>
                  <p class="font-mono text-mono-md text-primary mt-1">{{ album.title }}</p>
                </div>

                <div class="rounded-sm border border-border-stone dark:border-white/12 bg-paper dark:bg-[#1B1B20] p-4">
                  <span class="block font-mono text-mono-sm text-muted uppercase mb-1.5">
                    REZA'S NOTE
                  </span>
                  <p class="font-body text-body-md text-ink text-pretty">
                    {{ album.note }}
                  </p>
                </div>
              </div>

              <div class="flex flex-col gap-2.5 pt-4 border-t border-border-stone dark:border-white/10">
                <a
                  :href="album.previewUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-jet dark:hover:bg-white dark:hover:text-[#09090B]"
                >
                  <span>Listen on Spotify / Streaming</span>
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">north_east</span>
                </a>
                <p class="font-mono text-[11px] text-muted text-center">
                  Opens external streaming search in a new tab
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.album-3d,
.sleeve-box {
  transform-style: preserve-3d;
  will-change: transform;
}

.album-smooth {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.vinyl-lp-orbit {
  transform-style: preserve-3d;
}

.sleeve-face {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.sleeve-front {
  transform: translateZ(2px);
}

.sleeve-back {
  transform: rotateY(180deg) translateZ(2px);
}

.album-modal-enter-active,
.album-modal-leave-active {
  transition: opacity 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.album-modal-enter-active .album-modal-panel,
.album-modal-leave-active .album-modal-panel {
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.album-modal-enter-from,
.album-modal-leave-to {
  opacity: 0;
}

.album-modal-enter-from .album-modal-panel,
.album-modal-leave-to .album-modal-panel {
  transform: translateY(8px) scale(0.99);
}

@media (prefers-reduced-motion: reduce) {
  .album-smooth,
  .album-modal-enter-active,
  .album-modal-leave-active,
  .album-modal-enter-active .album-modal-panel,
  .album-modal-leave-active .album-modal-panel {
    transition: none;
  }
}
</style>
