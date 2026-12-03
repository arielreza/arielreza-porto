<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useReducedMotion } from '@/composables/useReducedMotion'

const ANGLES = [
  {
    key: 'front',
    label: 'FRONT',
    primarySrc: '/images/mu-jersey-front.jpg',
    fallbackSrc: '/images/mu-jersey-front.png',
    alt: 'Manchester United 1998-99 Retro Home Jersey Front',
    centerDeg: 0,
  },
  {
    key: 'side-right',
    label: 'RIGHT SIDE',
    primarySrc: '/images/mu-jersey-side-right.jpg',
    fallbackSrc: null,
    alt: 'Manchester United 1998-99 Retro Home Jersey Right Side',
    centerDeg: 90,
  },
  {
    key: 'back',
    label: 'BACK',
    primarySrc: '/images/mu-jersey-back.jpg',
    fallbackSrc: '/images/mu-jersey-back.png',
    alt: 'Manchester United 1998-99 Retro Home Jersey Back',
    centerDeg: 180,
  },
  {
    key: 'side-left',
    label: 'LEFT SIDE',
    primarySrc: '/images/mu-jersey-side-left.jpg',
    fallbackSrc: null,
    alt: 'Manchester United 1998-99 Retro Home Jersey Left Side',
    centerDeg: 270,
  },
]

const { prefersReducedMotion } = useReducedMotion()

const stageRef = ref(null)
const isAutoSpinning = ref(false)
const isDragging = ref(false)
const isHovered = ref(false)

const tiltX = ref(0)
const tiltY = ref(0)
const dragYaw = ref(0)
const glareX = ref(50)
const glareY = ref(50)

// Track per-angle image state: 'primary' -> 'fallback' -> 'svg'
const angleMediaState = reactive({
  front: 'primary',
  'side-right': 'primary',
  back: 'primary',
  'side-left': 'primary',
})

let pointerStartX = 0
let dragStartYaw = 0
let spinRafId = null
let lastFrameTime = 0
let hoverRafId = null
let pendingPointer = null

const totalRotationY = computed(() => dragYaw.value + tiltY.value)

const normalizedDeg = computed(() => ((totalRotationY.value % 360) + 360) % 360)

const activeAngle = computed(() => {
  const deg = normalizedDeg.value
  if (deg >= 45 && deg < 135) return ANGLES[1]
  if (deg >= 135 && deg < 225) return ANGLES[2]
  if (deg >= 225 && deg < 315) return ANGLES[3]
  return ANGLES[0]
})

function resolvedAngleSrc(angle) {
  const state = angleMediaState[angle.key]
  if (state === 'primary') return angle.primarySrc
  if (state === 'fallback' && angle.fallbackSrc) return angle.fallbackSrc
  return null
}

const localYawOffset = computed(() => {
  const deg = normalizedDeg.value
  const center = activeAngle.value.centerDeg
  let diff = deg - center
  if (center === 0 && deg >= 315) {
    diff = deg - 360
  }
  // Clamp local CSS rotateY tilt to +-8deg so 90deg side-profile renders never squash paper-thin
  return Math.max(-8, Math.min(8, (diff / 45) * 8))
})

const cardTransformStyle = computed(() => {
  if (prefersReducedMotion.value) {
    return { transform: 'perspective(900px) translate3d(0, 0, 0)' }
  }
  const rx = tiltX.value.toFixed(2)
  const ry = localYawOffset.value.toFixed(2)
  return {
    transform: `perspective(900px) translate3d(0, 0, 0) rotateX(${rx}deg) rotateY(${ry}deg)`,
  }
})

const glareStyle = computed(() => {
  if (prefersReducedMotion.value || (!isHovered.value && !isDragging.value)) {
    return { opacity: 0 }
  }
  return {
    opacity: 0.28,
    background: `radial-gradient(circle at ${glareX.value}% ${glareY.value}%, rgba(255,255,255,0.26) 0%, rgba(230,57,0,0.08) 38%, transparent 72%)`,
  }
})

function handleAngleImageError(angle, failedStage = angleMediaState[angle.key]) {
  if (failedStage === 'primary' && angleMediaState[angle.key] === 'primary') {
    if (angle.fallbackSrc) {
      angleMediaState[angle.key] = 'fallback'
    } else {
      angleMediaState[angle.key] = 'svg'
    }
  } else if (failedStage === 'fallback' && angleMediaState[angle.key] === 'fallback') {
    angleMediaState[angle.key] = 'svg'
  }
}

function stepAutoSpin(timestamp) {
  if (!isAutoSpinning.value || prefersReducedMotion.value) {
    spinRafId = null
    return
  }
  if (!lastFrameTime) lastFrameTime = timestamp
  const deltaSec = Math.min((timestamp - lastFrameTime) / 1000, 0.05)
  lastFrameTime = timestamp

  if (!isDragging.value) {
    dragYaw.value = (dragYaw.value + deltaSec * 65) % 360
  }
  spinRafId = window.requestAnimationFrame(stepAutoSpin)
}

function toggleAutoSpin() {
  if (prefersReducedMotion.value) {
    dragYaw.value = (dragYaw.value + 90) % 360
    return
  }
  isAutoSpinning.value = !isAutoSpinning.value
}

watch(isAutoSpinning, (spinning) => {
  if (spinning && !prefersReducedMotion.value) {
    lastFrameTime = 0
    if (!spinRafId) {
      spinRafId = window.requestAnimationFrame(stepAutoSpin)
    }
  } else if (spinRafId) {
    window.cancelAnimationFrame(spinRafId)
    spinRafId = null
  }
})

watch(prefersReducedMotion, (reduced) => {
  if (reduced) {
    isAutoSpinning.value = false
    tiltX.value = 0
    tiltY.value = 0
  }
})

function flushPointerTilt() {
  hoverRafId = null
  if (!pendingPointer || !stageRef.value || prefersReducedMotion.value) return

  const rect = stageRef.value.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return

  const normX = Math.max(-1, Math.min(1, ((pendingPointer.clientX - rect.left) / rect.width) * 2 - 1))
  const normY = Math.max(-1, Math.min(1, ((pendingPointer.clientY - rect.top) / rect.height) * 2 - 1))

  glareX.value = ((normX + 1) / 2) * 100
  glareY.value = ((normY + 1) / 2) * 100

  if (!isDragging.value) {
    tiltX.value = -normY * 8
    tiltY.value = isAutoSpinning.value ? 0 : normX * 14
  }
}

function onPointerDown(event) {
  isDragging.value = true
  isAutoSpinning.value = false
  pointerStartX = event.clientX
  dragStartYaw = dragYaw.value
  event.currentTarget.setPointerCapture?.(event.pointerId)
}

function onPointerMove(event) {
  if (isDragging.value) {
    const deltaX = event.clientX - pointerStartX
    dragYaw.value = dragStartYaw + deltaX * 0.9
  }

  if (prefersReducedMotion.value || event.pointerType === 'touch') return
  pendingPointer = { clientX: event.clientX, clientY: event.clientY }
  if (!hoverRafId) {
    hoverRafId = window.requestAnimationFrame(flushPointerTilt)
  }
}

function onPointerUp(event) {
  if (isDragging.value) {
    isDragging.value = false
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  }
}

function onPointerEnter(event) {
  if (event.pointerType === 'touch') return
  isHovered.value = true
}

function onPointerLeave() {
  isHovered.value = false
  isDragging.value = false
  pendingPointer = null
  tiltX.value = 0
  tiltY.value = 0
}

onBeforeUnmount(() => {
  if (spinRafId) window.cancelAnimationFrame(spinRafId)
  if (hoverRafId) window.cancelAnimationFrame(hoverRafId)
})
</script>

<template>
  <div class="rounded-sm border border-jet-border dark:border-white/12 bg-jet dark:bg-[#0B0B0D] p-4 flex flex-col justify-between gap-3">
    <!-- Top Badges + 360 Spin Toggle -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span class="rounded-sm bg-primary px-2 py-0.5 font-mono text-mono-sm text-on-primary">
          MAN UTD
        </span>
        <span class="font-mono text-mono-sm text-jet-muted tabular-nums">1878</span>
      </div>

      <button
        type="button"
        :aria-pressed="isAutoSpinning"
        class="inline-flex min-h-[44px] sm:min-h-[26px] items-center gap-1 rounded-full border px-3 sm:px-2 py-2 sm:py-0.5 font-mono text-[11px] leading-4 transition-colors duration-state-change"
        :class="
          isAutoSpinning
            ? 'border-vermilion bg-vermilion text-on-vermilion'
            : 'border-jet-border dark:border-white/15 bg-jet-elevated dark:bg-[#18181C] text-jet-muted dark:text-[#C4C0B6] hover:border-vermilion hover:text-on-jet'
        "
        @click="toggleAutoSpin"
      >
        <span class="material-symbols-outlined text-[13px]" aria-hidden="true">360</span>
        <span>{{ prefersReducedMotion ? 'ROTATE 90°' : '360° SPIN' }}</span>
      </button>
    </div>

    <!-- 4-Angle 360° Volumetric Jersey Stage -->
    <div
      ref="stageRef"
      class="relative h-40 w-full rounded-sm border border-jet-border dark:border-white/10 bg-jet-elevated dark:bg-[#131316] overflow-hidden select-none touch-pan-y"
      :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
      role="region"
      aria-label="Interactive 360-degree Manchester United jersey showcase. Drag horizontally to inspect all four angles."
      @pointerenter="onPointerEnter"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @pointerleave="onPointerLeave"
    >
      <!-- Subtle Swiss Pitch Grid -->
      <div
        class="absolute inset-0 opacity-20 pointer-events-none"
        style="
          background-image:
            linear-gradient(to right, #2e2e2e 1px, transparent 1px),
            linear-gradient(to bottom, #2e2e2e 1px, transparent 1px);
          background-size: 16px 16px;
        "
        aria-hidden="true"
      />

      <!-- Specular Glare Overlay -->
      <div
        class="absolute inset-0 pointer-events-none transition-opacity duration-state-change z-10"
        :style="glareStyle"
        aria-hidden="true"
      />

      <!-- Volumetric 3D Tilt Container with Crossfade Stack -->
      <div class="relative w-full h-full flex items-center justify-center p-2">
        <div
          class="jersey-volumetric relative w-full h-full"
          :class="{ 'jersey-smooth': !isDragging && !isAutoSpinning }"
          :style="cardTransformStyle"
        >
          <div
            v-for="angle in ANGLES"
            :key="angle.key"
            class="absolute inset-0 flex items-center justify-center transition-opacity duration-200 ease-out motion-reduce:transition-none"
            :class="activeAngle.key === angle.key ? 'opacity-100' : 'opacity-0 pointer-events-none'"
            :aria-hidden="activeAngle.key !== angle.key"
          >
            <img
              v-if="resolvedAngleSrc(angle)"
              :src="resolvedAngleSrc(angle)"
              :alt="angle.alt"
              decoding="async"
              class="h-full w-auto object-contain mix-blend-lighten drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] pointer-events-none"
              @error="handleAngleImageError(angle, angleMediaState[angle.key])"
            />

            <!-- Inline SVG Fallback (Only when image assets are missing) -->
            <svg
              v-else-if="angle.key === 'back'"
              viewBox="0 0 120 132"
              class="h-full w-auto drop-shadow-[0_10px_14px_rgba(0,0,0,0.65)]"
              aria-label="Manchester United retro kit back illustration"
            >
              <path
                d="M34 14 L10 30 L20 52 L32 46 L32 120 L88 120 L88 46 L100 52 L110 30 L86 14 L72 19 C64 21 56 21 48 19 Z"
                fill="#A82900"
                stroke="#0D0D0D"
                stroke-width="2.5"
              />
              <path d="M46 15 Q60 22 74 15" fill="none" stroke="#FFFFFF" stroke-width="3" />
              <path d="M32 113 H88 V120 H32 Z" fill="#0D0D0D" />
              <path d="M32 110 H88 V113 H32 Z" fill="#FFFFFF" />
              <text x="60" y="42" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="9" font-weight="700" letter-spacing="1.5">REZA</text>
              <text x="60" y="90" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="40" font-weight="800">07</text>
            </svg>

            <svg
              v-else
              viewBox="0 0 120 132"
              class="h-full w-auto drop-shadow-[0_10px_14px_rgba(0,0,0,0.65)]"
              aria-label="Manchester United retro red, white, and black kit illustration"
            >
              <path
                d="M34 14 L10 30 L20 52 L32 46 L32 120 L88 120 L88 46 L100 52 L110 30 L86 14 L72 22 C65 26 55 26 48 22 Z"
                fill="#C83200"
                stroke="#0D0D0D"
                stroke-width="2.5"
              />
              <path
                d="M44 15 L60 28 L76 15 L71 12 L60 21 L49 12 Z"
                fill="#FFFFFF"
                stroke="#0D0D0D"
                stroke-width="1.5"
              />
              <path d="M16 44 L22 50 L31 45 L25 39 Z" fill="#FFFFFF" />
              <path d="M104 44 L98 50 L89 45 L95 39 Z" fill="#FFFFFF" />
              <path d="M32 113 H88 V120 H32 Z" fill="#0D0D0D" />
              <path d="M32 110 H88 V113 H32 Z" fill="#FFFFFF" />
              <rect x="66" y="34" width="12" height="14" rx="3" fill="#0D0D0D" stroke="#FFFFFF" stroke-width="1.2" />
              <text x="72" y="44" text-anchor="middle" fill="#E63900" font-family="monospace" font-size="6.5" font-weight="700">MU</text>
              <circle cx="45" cy="41" r="4.5" fill="#FFFFFF" />
              <rect x="37" y="57" width="46" height="14" rx="1.5" fill="#0D0D0D" fill-opacity="0.88" />
              <text x="60" y="66.5" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="8" font-weight="700" letter-spacing="1.4">1878</text>
            </svg>
          </div>
        </div>
      </div>

      <!-- Active Angle Telemetry + Drag Cue -->
      <span class="absolute bottom-1.5 left-2 font-mono text-[10px] text-vermilion tabular-nums pointer-events-none z-20">
        {{ activeAngle.label }} • {{ Math.round(normalizedDeg) }}°
      </span>
      <span class="absolute bottom-1.5 right-2 font-mono text-[10px] text-jet-muted pointer-events-none z-20">
        DRAG 360°
      </span>
    </div>

    <div>
      <p class="font-display text-title-md text-on-jet">Manchester United</p>
      <p class="font-body text-body-sm text-jet-muted mt-1">
        Early morning kickoffs, vintage kits, and lifelong United loyalty.
      </p>
    </div>
  </div>
</template>

<style scoped>
.jersey-volumetric {
  will-change: transform;
}

.jersey-smooth {
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  .jersey-smooth {
    transition: none;
  }
}
</style>
