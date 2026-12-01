import { watch } from 'vue'
import { currentScrollY } from './useLenis'

const trackedElements = new Set()
let scrubRafId = null
let watcherInitialized = false
let resizeListenerBound = false

// Cache the last known scroll Y so updateAllScrubs() reads the Lenis-driven
// value rather than window.scrollY (which Lenis does NOT keep in sync).
let _latestScrollY = 0

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function resolveDelayMs(el, binding) {
  if (typeof binding?.value === 'number' && !Number.isNaN(binding.value)) {
    return Math.max(0, binding.value)
  }
  if (binding?.value && typeof binding.value.delay === 'number') {
    return Math.max(0, binding.value.delay)
  }
  const attrDelay = Number(el.dataset?.delay)
  return Number.isFinite(attrDelay) && attrDelay > 0 ? attrDelay : 0
}

function updateAllScrubs() {
  scrubRafId = null
  if (typeof window === 'undefined' || trackedElements.size === 0) return

  const vh = window.innerHeight || 1
  // Use Lenis-tracked scroll position; fall back to native window.scrollY only
  // when Lenis hasn't reported yet (e.g. reduced-motion fallback path).
  const scrollY = _latestScrollY || window.scrollY || 0
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh)
  const remainingBottom = maxScroll - scrollY
  const bottomBoost = remainingBottom < 320 ? Math.max(0, Math.min(1, 1 - remainingBottom / 320)) : 0

  const reduced = prefersReducedMotion()
  const startY = vh * 0.96
  const endY = vh * 0.72
  const span = Math.max(1, startY - endY)

  // Batch DOM reads first to avoid layout thrashing
  const measurements = []
  for (const el of trackedElements) {
    const rect = el.getBoundingClientRect()
    measurements.push({ el, top: rect.top })
  }

  // Batch DOM style writes
  for (const { el, top } of measurements) {
    let p = 1

    if (!reduced) {
      const staggerMs = Number(el.dataset.revealDelay) || 0
      // Convert stagger delay into a gentle spatial threshold offset (capped at 130px)
      const spatialOffset = Math.min(staggerMs * 0.24, 130)
      const effectiveTop = top + spatialOffset

      if (effectiveTop >= startY) {
        p = 0
      } else if (effectiveTop <= endY) {
        p = 1
      } else {
        const rawP = (startY - effectiveTop) / span
        p = 1 - Math.pow(1 - rawP, 2.2)
      }

      if (top < vh && bottomBoost > p) {
        p = bottomBoost
      }
    }

    const pStr = p.toFixed(4)
    if (el._lastScrubP !== pStr) {
      el._lastScrubP = pStr
      el.style.setProperty('--p', pStr)
    }
  }
}

function scheduleScrubUpdate() {
  if (scrubRafId || typeof window === 'undefined') return
  scrubRafId = window.requestAnimationFrame(updateAllScrubs)
}

function ensureListeners() {
  if (typeof window === 'undefined') return

  if (!watcherInitialized) {
    watcherInitialized = true
    watch(currentScrollY, (y) => {
      _latestScrollY = y
      scheduleScrubUpdate()
    })
  }

  if (!resizeListenerBound) {
    resizeListenerBound = true
    window.addEventListener('scroll', () => {
      _latestScrollY = window.scrollY || 0
      scheduleScrubUpdate()
    }, { passive: true })
    window.addEventListener('resize', scheduleScrubUpdate, { passive: true })
    window.matchMedia?.('(prefers-reduced-motion: reduce)').addEventListener(
      'change',
      scheduleScrubUpdate,
    )
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      new ResizeObserver(scheduleScrubUpdate).observe(document.body)
    }
  }
}

export const vReveal = {
  mounted(el, binding) {
    const isLine = el.classList.contains('reveal-line')
    const delayMs = resolveDelayMs(el, binding)
    el.dataset.revealDelay = String(delayMs)

    if (!isLine) {
      el.classList.add('reveal-item')
    }

    if (prefersReducedMotion()) {
      el._lastScrubP = '1.0000'
      el.style.setProperty('--p', '1')
      return
    }

    trackedElements.add(el)
    ensureListeners()
    scheduleScrubUpdate()
  },

  updated(el, binding) {
    const delayMs = resolveDelayMs(el, binding)
    el.dataset.revealDelay = String(delayMs)
    scheduleScrubUpdate()
  },

  unmounted(el) {
    trackedElements.delete(el)
  },
}

export function useScrollReveal() {
  return { vReveal }
}
