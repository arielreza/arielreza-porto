<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { LINKS, SOCIAL_TILES } from '@/data/portfolio'

const PRIMARY_CTA_CLASS =
  'inline-flex min-h-[48px] w-full sm:w-auto max-w-full min-w-0 items-center justify-center gap-2.5 rounded-full border border-primary bg-primary px-5 sm:px-7 py-3.5 sm:py-4 font-display text-[14px] sm:text-title-md text-center text-[#FFFFFF] whitespace-normal break-words transition-all duration-state-change hover:bg-jet hover:text-[#FFFFFF] hover:border-jet dark:bg-primary dark:text-[#FFFFFF] dark:border-primary dark:hover:bg-[#E63900] dark:hover:border-[#E63900] dark:hover:text-[#FFFFFF] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0'

const isCopied = ref(false)
let copyResetTimer = null

async function copyPhoneNumber() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(LINKS.phoneLocal)
    } else {
      const textarea = document.createElement('textarea')
      textarea.value = LINKS.phoneLocal
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    isCopied.value = true
    if (copyResetTimer) window.clearTimeout(copyResetTimer)
    copyResetTimer = window.setTimeout(() => {
      isCopied.value = false
      copyResetTimer = null
    }, 2000)
  } catch {
    isCopied.value = false
  }
}

onBeforeUnmount(() => {
  if (copyResetTimer) {
    window.clearTimeout(copyResetTimer)
    copyResetTimer = null
  }
})
</script>

<template>
  <footer id="contact" class="px-4 sm:px-6 pt-12 sm:pt-20 scroll-mt-20 sm:scroll-mt-24">
    <div v-reveal="60" class="max-w-6xl mx-auto">
      <div class="rounded-md border border-ink dark:border-white/12 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 p-5 sm:p-10 flex flex-col gap-7 sm:gap-8 swiss-card-lift min-w-0">
        <div class="flex flex-col gap-4">
          <h2 class="font-display text-display-xl-mobile md:text-display-xl text-ink uppercase tracking-tight text-balance">
            GOT AN IDEA TO BUILD OR A ROOM THAT NEEDS A SET?
            <span class="text-primary">LET'S TALK.</span>
          </h2>

          <p class="font-body text-body-lg text-muted max-w-2xl text-pretty">
            Open for freelance web builds, product collaborations, pop-up activations, or DJ
            bookings in Jakarta &amp; Malang. Hit me up directly on WhatsApp or shoot an email.
          </p>
        </div>

        <!-- Primary & Secondary Reach-Out CTAs -->
        <div class="flex flex-col gap-3 min-w-0">
          <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 min-w-0">
            <a
              :href="LINKS.whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              :class="PRIMARY_CTA_CLASS"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-5 w-5 shrink-0 fill-current"
                aria-hidden="true"
              >
                <path
                  d="M12.04 2C6.51 2 2 6.48 2 12c0 1.94.55 3.79 1.6 5.39L2.55 21.5l4.23-1.08A10.02 10.02 0 0 0 12.04 22C17.56 22 22 17.51 22 12S17.56 2 12.04 2zm5.85 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19.01.45-.07.7.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.08.12.08.7-.17 1.4z"
                />
              </svg>
              <span class="tabular-nums">
                Chat on WhatsApp — {{ LINKS.phoneLocalFormatted }} ↗
              </span>
            </a>

            <a
              :href="`mailto:${LINKS.email}`"
              :class="PRIMARY_CTA_CLASS"
            >
              <span class="min-w-0 break-all sm:break-normal">Email — {{ LINKS.email }} ↗</span>
            </a>
          </div>

          <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              class="inline-flex min-h-[46px] sm:min-h-[34px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border border-border-stone dark:border-white/15 bg-[#F5F3EE] dark:bg-[#18181C] px-4 py-2 sm:py-1.5 font-mono text-mono-sm text-[#0D0D0D] dark:text-[#F5F3EE] transition-colors duration-state-change hover:border-ink dark:hover:border-vermilion/60 hover:bg-card-subtle dark:hover:bg-[#23232A]"
              @click="copyPhoneNumber"
            >
              <span class="material-symbols-outlined text-body-md" aria-hidden="true">
                {{ isCopied ? 'check' : 'content_copy' }}
              </span>
              <span>{{ isCopied ? 'Copied!' : `Copy Number (${LINKS.phoneLocal})` }}</span>
            </button>
            <span class="font-mono text-mono-sm text-[#4A4740] dark:text-[#C4C0B6]">
              Direct line • Jakarta / Malang (WIB)
            </span>
          </div>
        </div>

        <!-- 5-Column Social & Connect Tile Strip -->
        <div class="flex flex-col gap-2.5">
          <span class="font-mono text-mono-sm text-[#4A4740] dark:text-[#C4C0B6] uppercase">
            CONNECT ACROSS PLATFORMS
          </span>

          <div class="social-strip rounded-sm border border-ink dark:border-white/15 bg-border-stone dark:bg-white/12 overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px">
            <a
              v-for="(tile, index) in SOCIAL_TILES"
              :key="tile.id"
              :href="tile.href"
              target="_blank"
              rel="noopener noreferrer"
              class="social-tile group relative overflow-hidden bg-[#F5F3EE] dark:bg-[#18181C] text-[#0D0D0D] dark:text-[#F5F3EE] p-3.5 sm:p-5 flex flex-col justify-between gap-4 sm:gap-5 min-w-0 transition-all duration-300 motion-reduce:transition-none"
              :class="{ 'col-span-2 sm:col-span-2 lg:col-span-1': SOCIAL_TILES.length % 2 === 1 && index === SOCIAL_TILES.length - 1 }"
            >
              <!-- Smooth Brand Fill Layer -->
              <span
                class="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 motion-reduce:transition-none"
                :style="{ background: tile.hoverBg }"
                aria-hidden="true"
              />

              <!-- Top Row: Brand SVG Icon + Arrow -->
              <div class="relative z-10 flex items-center justify-between gap-2">
                <!-- Instagram -->
                <svg
                  v-if="tile.id === 'instagram'"
                  viewBox="0 0 24 24"
                  class="social-tile-icon h-5 w-5 text-[#0D0D0D] dark:text-[#F5F3EE] group-hover:text-white dark:group-hover:text-white transition-colors duration-300 fill-none stroke-current"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="1" class="fill-current stroke-none" />
                </svg>

                <!-- GitHub -->
                <svg
                  v-else-if="tile.id === 'github'"
                  viewBox="0 0 24 24"
                  class="social-tile-icon h-5 w-5 fill-current text-[#0D0D0D] dark:text-[#F5F3EE] group-hover:text-white dark:group-hover:text-white transition-colors duration-300"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>

                <!-- LinkedIn -->
                <svg
                  v-else-if="tile.id === 'linkedin'"
                  viewBox="0 0 24 24"
                  class="social-tile-icon h-5 w-5 fill-current text-[#0D0D0D] dark:text-[#F5F3EE] group-hover:text-white dark:group-hover:text-white transition-colors duration-300"
                  aria-hidden="true"
                >
                  <path
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                  />
                </svg>

                <!-- SoundCloud -->
                <svg
                  v-else-if="tile.id === 'soundcloud'"
                  viewBox="0 0 24 24"
                  class="social-tile-icon h-5 w-5 fill-current text-[#0D0D0D] dark:text-[#F5F3EE] group-hover:text-white dark:group-hover:text-white transition-colors duration-300"
                  aria-hidden="true"
                >
                  <path
                    d="M11.56 8.87V17h8.76c1.48 0 2.68-1.18 2.68-2.64 0-1.43-1.16-2.6-2.61-2.64-.35-2.18-2.26-3.85-4.56-3.85-1.78 0-3.32 1-4.09 2.46-.06-.49-.12-.97-.18-1.46zM9.6 10.1V17h1.1V9.65c-.38.12-.74.27-1.1.45zm-2 1.43V17h1.1v-5.95c-.39.12-.75.29-1.1.48zm-2 1.15V17h1.1v-4.72c-.38.08-.75.22-1.1.4zm-2 1.29V17h1.1v-3.25c-.39.02-.76.09-1.1.22zM1.6 15.23c0 .98.6 1.77 1.1 1.77v-3.2c-.63.24-1.1.78-1.1 1.43z"
                  />
                </svg>

                <!-- WhatsApp -->
                <svg
                  v-else-if="tile.id === 'whatsapp'"
                  viewBox="0 0 24 24"
                  class="social-tile-icon h-5 w-5 fill-current text-[#0D0D0D] dark:text-[#F5F3EE] group-hover:text-white dark:group-hover:text-white transition-colors duration-300"
                  aria-hidden="true"
                >
                  <path
                    d="M12.04 2C6.51 2 2 6.48 2 12c0 1.94.55 3.79 1.6 5.39L2.55 21.5l4.23-1.08A10.02 10.02 0 0 0 12.04 22C17.56 22 22 17.51 22 12S17.56 2 12.04 2zm5.85 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19.01.45-.07.7.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.08.12.08.7-.17 1.4z"
                  />
                </svg>

                <span
                  class="social-tile-arrow font-mono text-mono-sm text-[#4A4740] dark:text-[#C4C0B6] group-hover:text-white dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 motion-reduce:transform-none"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>

              <!-- Bottom Row: Title + Handle -->
              <div class="relative z-10 min-w-0">
                <p class="social-tile-title font-display text-title-md text-[#0D0D0D] dark:text-[#F5F3EE] group-hover:text-white dark:group-hover:text-white transition-colors duration-300">
                  {{ tile.name }}
                </p>
                <p class="social-tile-handle font-mono text-[11px] sm:text-mono-sm leading-snug text-[#4A4740] dark:text-[#C4C0B6] break-words mt-0.5 group-hover:text-white dark:group-hover:text-white transition-colors duration-300">
                  {{ tile.handle }}
                </p>
              </div>
            </a>
          </div>
        </div>

        <!-- Sub-Footer: Direct Info + Active Collectives & Ventures -->
        <div class="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border-stone dark:border-white/15 font-mono text-mono-sm text-[#4A4740] dark:text-[#C4C0B6] min-w-0">
          <div class="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1 sm:gap-y-2 min-w-0">
            <a
              :href="`mailto:${LINKS.email}`"
              class="inline-flex min-h-[46px] sm:min-h-0 items-center text-[#0D0D0D] dark:text-[#F5F3EE] hover:text-primary transition-colors duration-state-change break-all sm:break-normal"
            >
              {{ LINKS.email }}
            </a>
            <a
              :href="LINKS.phoneHref"
              class="inline-flex min-h-[46px] sm:min-h-0 items-center text-[#4A4740] dark:text-[#C4C0B6] hover:text-[#0D0D0D] dark:hover:text-[#F5F3EE] transition-colors duration-state-change tabular-nums"
            >
              {{ LINKS.phone }}
            </a>
            <a
              :href="LINKS.instagram"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-[46px] sm:min-h-0 items-center text-[#4A4740] dark:text-[#C4C0B6] hover:text-[#0D0D0D] dark:hover:text-[#F5F3EE] transition-colors duration-state-change"
            >
              IG @arielreza
            </a>
            <div class="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-1.5 gap-y-0.5">
              <span>Collectives &amp; Ventures</span>
              <span class="inline-flex flex-wrap items-center">
                (<a
                  :href="LINKS.instagramDazed"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-[44px] sm:min-h-0 items-center text-[#0D0D0D] dark:text-[#F5F3EE] underline decoration-vermilion/60 underline-offset-4 hover:text-primary transition-colors duration-state-change whitespace-nowrap"
                >@get__dazed</a><span class="mx-1">&amp;</span><a
                  :href="LINKS.instagramNyaris"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-[44px] sm:min-h-0 items-center text-[#0D0D0D] dark:text-[#F5F3EE] underline decoration-vermilion/60 underline-offset-4 hover:text-primary transition-colors duration-state-change whitespace-nowrap"
                >@nyaris.popup</a>)
              </span>
            </div>
          </div>
          <span class="text-[#0D0D0D] dark:text-[#F5F3EE]">© 2026 ARIELREZA // ZA</span>
        </div>
      </div>
    </div>
  </footer>
</template>
