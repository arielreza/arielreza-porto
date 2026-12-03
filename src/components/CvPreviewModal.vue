<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { pauseLenis, resumeLenis } from '@/composables/useLenis'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  pdfUrl: {
    type: String,
    default: '/cv/Muhammad-Mahdi-Arielreza-Hafiz-CV-2026.pdf',
  },
  downloadName: {
    type: String,
    default: 'Muhammad-Mahdi-Arielreza-Hafiz-CV-2026.pdf',
  },
  title: {
    type: String,
    default: 'RESUME // MUHAMMAD MAHDI ARIELREZA HAFIZ (2026)',
  },
})

const emit = defineEmits(['close'])

const closeBtnRef = ref(null)
const isChecking = ref(false)
const previewUnavailable = ref(false)
let previousBodyOverflow = ''

function closeModal() {
  emit('close')
}

function handleKeydown(event) {
  if (event.key === 'Escape' && props.open) {
    event.preventDefault()
    closeModal()
  }
}

async function verifyPdfAvailability() {
  isChecking.value = true
  previewUnavailable.value = false

  try {
    const response = await fetch(props.pdfUrl, { method: 'HEAD' })
    const contentType = response.headers.get('content-type') || ''
    if (!response.ok || !contentType.toLowerCase().includes('pdf')) {
      previewUnavailable.value = true
    }
  } catch {
    previewUnavailable.value = true
  } finally {
    isChecking.value = false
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

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      lockScroll()
      window.addEventListener('keydown', handleKeydown)
      verifyPdfAvailability()
      await nextTick()
      closeBtnRef.value?.focus()
    } else {
      unlockScroll()
      window.removeEventListener('keydown', handleKeydown)
    }
  },
)

onBeforeUnmount(() => {
  if (props.open) {
    unlockScroll()
  }
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="cv-modal">
      <div
        v-if="open"
        data-lenis-prevent
        class="fixed inset-0 z-[60] flex items-center justify-center bg-jet/75 backdrop-blur-sm p-3 sm:p-6"
        @click.self="closeModal"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          class="cv-modal-panel w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-md border border-jet dark:border-white/15 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] shadow-2xl flex flex-col"
        >
          <!-- Header Bar -->
          <div class="bg-paper dark:bg-[#0E0E11] border-b border-jet dark:border-white/12 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <span
              id="cv-modal-title"
              class="font-mono text-mono-sm text-ink uppercase tracking-wide"
            >
              {{ title }}
            </span>

            <div class="flex flex-wrap items-center gap-2">
              <a
                :href="pdfUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-1 rounded-full border border-ink dark:border-white/15 bg-white dark:bg-[#1B1B20] px-3.5 py-1.5 font-mono text-mono-sm text-ink whitespace-nowrap transition-colors duration-state-change hover:bg-card-subtle dark:hover:bg-[#23232A] dark:hover:border-vermilion/60"
              >
                <span>Open in New Tab ↗</span>
              </a>

              <a
                :href="pdfUrl"
                :download="downloadName"
                class="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 font-mono text-mono-sm text-on-primary whitespace-nowrap transition-colors duration-state-change hover:bg-vermilion"
              >
                <span>Download PDF ↓</span>
              </a>

              <button
                ref="closeBtnRef"
                type="button"
                aria-label="Close resume preview"
                class="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-1 rounded-full border border-jet dark:border-white/15 bg-jet dark:bg-[#1B1B20] px-3.5 py-1.5 font-mono text-mono-sm text-on-jet dark:text-ink whitespace-nowrap transition-colors duration-state-change hover:bg-primary hover:border-primary dark:hover:bg-vermilion dark:hover:border-vermilion dark:hover:text-white"
                @click="closeModal"
              >
                <span>Close [ESC]</span>
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>

          <!-- Body: Responsive Embedded PDF Viewer or Clean Fallback -->
          <div class="relative bg-[#EAE7DF] dark:bg-[#09090B]">
            <div
              v-if="isChecking"
              class="w-full h-[75vh] flex flex-col items-center justify-center gap-2 bg-paper dark:bg-[#09090B] p-6 text-center"
            >
              <span class="font-mono text-mono-sm text-primary uppercase">LOADING DOCUMENT</span>
              <p class="font-body text-body-md text-muted">
                Preparing resume preview...
              </p>
            </div>

            <div
              v-else-if="previewUnavailable"
              class="w-full h-[75vh] flex flex-col items-center justify-center gap-5 bg-paper dark:bg-[#09090B] p-6 sm:p-10 text-center"
            >
              <div class="max-w-md rounded-md border border-ink dark:border-white/15 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] p-6 flex flex-col items-center gap-4">
                <span class="rounded-sm bg-vermilion-soft px-2.5 py-1 font-mono text-mono-sm text-on-vermilion-soft">
                  PDF PREVIEW UNAVAILABLE
                </span>
                <h3 class="font-display text-title-lg text-ink">
                  Unable to render inline PDF preview
                </h3>
                <p class="font-body text-body-md text-muted text-pretty">
                  Your browser may block embedded PDFs, or the file has not been placed at
                  <code class="font-mono text-mono-sm text-ink bg-[#EAE7DF] dark:bg-[#1B1B20] px-1.5 py-0.5 rounded-sm">
                    {{ pdfUrl }}
                  </code>
                  yet.
                </p>
                <div class="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    :href="pdfUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 rounded-full border border-ink dark:border-white/15 bg-white dark:bg-[#1B1B20] px-4 py-2 font-mono text-mono-sm text-ink transition-colors duration-state-change hover:bg-card-subtle dark:hover:bg-[#23232A] dark:hover:border-vermilion/60"
                  >
                    Open in New Tab ↗
                  </a>
                  <a
                    :href="pdfUrl"
                    :download="downloadName"
                    class="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-mono-sm text-on-primary transition-colors duration-state-change hover:bg-jet dark:hover:bg-white dark:hover:text-[#09090B]"
                  >
                    Download PDF ↓
                  </a>
                </div>
              </div>
            </div>

            <iframe
              v-else
              :src="`${pdfUrl}#toolbar=0`"
              class="w-full h-[75vh] block border-0 bg-white dark:bg-[#131316]"
              title="Resume PDF Preview — Muhammad Mahdi Arielreza Hafiz"
              @error="previewUnavailable = true"
            />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cv-modal-enter-active,
.cv-modal-leave-active {
  transition: opacity 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.cv-modal-enter-active .cv-modal-panel,
.cv-modal-leave-active .cv-modal-panel {
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}

.cv-modal-enter-from,
.cv-modal-leave-to {
  opacity: 0;
}

.cv-modal-enter-from .cv-modal-panel,
.cv-modal-leave-to .cv-modal-panel {
  transform: translateY(8px) scale(0.99);
}

@media (prefers-reduced-motion: reduce) {
  .cv-modal-enter-active,
  .cv-modal-leave-active,
  .cv-modal-enter-active .cv-modal-panel,
  .cv-modal-leave-active .cv-modal-panel {
    transition: none;
  }
}
</style>
