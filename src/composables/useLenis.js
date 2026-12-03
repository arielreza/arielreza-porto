import Lenis from 'lenis'
import { ref } from 'vue'

export const scrollProgress = ref(0)
export const currentScrollY = ref(0)

let lenisInstance = null
let rafId = null
let reducedMotionQuery = null
let motionChangeHandler = null
let nativeScrollBound = false

function updateNativeScrollMetrics() {
  if (typeof window === 'undefined') return
  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  const y = window.scrollY || 0
  currentScrollY.value = y
  scrollProgress.value = Math.max(0, Math.min(1, y / maxScroll))
}

function bindNativeScrollFallback() {
  if (nativeScrollBound || typeof window === 'undefined') return
  window.addEventListener('scroll', updateNativeScrollMetrics, { passive: true })
  nativeScrollBound = true
  updateNativeScrollMetrics()
}

function unbindNativeScrollFallback() {
  if (!nativeScrollBound || typeof window === 'undefined') return
  window.removeEventListener('scroll', updateNativeScrollMetrics)
  nativeScrollBound = false
}

function startRafLoop() {
  if (rafId || !lenisInstance) return

  const tick = (time) => {
    if (!lenisInstance) {
      rafId = null
      return
    }
    lenisInstance.raf(time)
    rafId = window.requestAnimationFrame(tick)
  }

  rafId = window.requestAnimationFrame(tick)
}

function stopRafLoop() {
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = null
  }
}

function createLenisInstance() {
  if (lenisInstance) return
  unbindNativeScrollFallback()

  lenisInstance = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
  })

  lenisInstance.on('scroll', ({ scroll, progress }) => {
    currentScrollY.value = scroll
    scrollProgress.value = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0
  })

  startRafLoop()
}

export function destroyLenis() {
  stopRafLoop()
  unbindNativeScrollFallback()
  if (lenisInstance) {
    lenisInstance.destroy()
    lenisInstance = null
  }
  if (reducedMotionQuery && motionChangeHandler) {
    reducedMotionQuery.removeEventListener('change', motionChangeHandler)
    reducedMotionQuery = null
    motionChangeHandler = null
  }
}

export function initLenis() {
  if (typeof window === 'undefined') return

  reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

  if (!reducedMotionQuery.matches) {
    createLenisInstance()
  } else {
    bindNativeScrollFallback()
  }

  motionChangeHandler = (event) => {
    if (event.matches) {
      stopRafLoop()
      if (lenisInstance) {
        lenisInstance.destroy()
        lenisInstance = null
      }
      bindNativeScrollFallback()
    } else {
      createLenisInstance()
    }
  }

  reducedMotionQuery.addEventListener('change', motionChangeHandler)
}

export function pauseLenis() {
  lenisInstance?.stop()
}

export function resumeLenis() {
  lenisInstance?.start()
}

export function jumpScrollBy(deltaY) {
  if (typeof window === 'undefined' || !Number.isFinite(deltaY) || Math.abs(deltaY) < 0.5) return
  const nextY = Math.max(0, (window.scrollY || 0) + deltaY)

  if (lenisInstance) {
    lenisInstance.resize()
    lenisInstance.scrollTo(nextY, {
      immediate: true,
      force: true,
    })
  } else {
    window.scrollTo(0, nextY)
    updateNativeScrollMetrics()
  }
}

export function scrollToSection(target, options = {}) {
  if (typeof window === 'undefined') return

  const selector = typeof target === 'string' && !target.startsWith('#') ? `#${target}` : target
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector
  if (!el) return

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (lenisInstance && !prefersReduced) {
    lenisInstance.scrollTo(el, {
      offset: -24,
      duration: 1.1,
      ...options,
    })
  } else {
    el.scrollIntoView({
      behavior: 'auto',
      block: 'start',
    })
  }
}
