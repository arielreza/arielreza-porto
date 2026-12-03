<script setup>
import { ref } from 'vue'
import { EXPERIENCES } from '@/data/portfolio'

const openIds = ref(
  new Set(EXPERIENCES.length > 0 ? [EXPERIENCES[0].id] : []),
)

function isOpen(id) {
  return openIds.value.has(id)
}

function toggleRow(id) {
  const next = new Set(openIds.value)
  if (next.has(id)) {
    next.delete(id)
  } else {
    next.add(id)
  }
  openIds.value = next
}

function badgeClasses(variant) {
  if (variant === 'primary') return 'bg-primary text-on-primary'
  if (variant === 'vermilion-soft') return 'bg-vermilion-soft text-on-vermilion-soft'
  return 'bg-[#EAE7DF] dark:bg-[#18181C] text-[#0D0D0D] dark:text-[#F5F3EE] dark:border dark:border-white/15'
}
</script>

<template>
  <section id="experience" class="px-4 sm:px-6 scroll-mt-20 sm:scroll-mt-24">
    <div class="max-w-6xl mx-auto flex flex-col gap-8">
      <div class="flex flex-col gap-2">
        <div v-reveal class="flex flex-col gap-2">
          <span class="font-mono text-mono-sm text-primary uppercase">
            01 // EXPERIENCE &amp; VENTURES
          </span>
          <h2 class="font-display text-display-lg-mobile md:text-display-lg text-ink">
            Code in production. Culture on the ground.
          </h2>
        </div>
        <span v-reveal="100" class="reveal-line block h-px w-full bg-ink mt-3" aria-hidden="true" />
      </div>

      <div class="flex flex-col gap-4">
        <div
          v-for="(item, index) in EXPERIENCES"
          :key="item.id"
          v-reveal="90 + index * 105"
        >
          <article
            class="rounded-md border bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] swiss-card-lift"
            :class="isOpen(item.id) ? 'border-ink dark:border-vermilion/60' : 'border-border-stone dark:border-white/12 hover:border-ink dark:hover:border-vermilion/60'"
          >
            <button
              type="button"
              :aria-expanded="isOpen(item.id)"
              :aria-controls="`exp-panel-${item.id}`"
              class="w-full min-h-[44px] p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 sm:gap-4 text-left"
              @click="toggleRow(item.id)"
            >
              <div class="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <span
                  class="font-mono text-headline-md tabular-nums shrink-0 leading-none pt-0.5 sm:pt-0"
                  :class="isOpen(item.id) ? 'text-primary' : 'text-ink'"
                >
                  {{ item.index }}
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-display text-title-md sm:text-title-lg text-ink break-words">
                    {{ item.title }}
                    <template v-if="item.handle">
                      (<a
                        :href="item.handle.href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="underline decoration-vermilion/60 underline-offset-4 hover:text-primary transition-colors duration-state-change whitespace-nowrap"
                        @click.stop
                      >{{ item.handle.label }}</a>)<template v-if="item.titleSuffix">{{ item.titleSuffix }}</template>
                    </template>
                  </h3>
                  <p class="font-mono text-mono-sm text-ink-stone mt-0.5 break-words">
                    {{ item.meta }}
                  </p>
                </div>
              </div>

              <div class="flex items-center justify-between sm:justify-end gap-2.5 sm:gap-3 w-full sm:w-auto shrink-0 pt-1 sm:pt-0 pr-0.5 sm:pr-0">
                <span
                  class="rounded-full px-3 py-1 font-mono text-mono-sm"
                  :class="badgeClasses(item.badgeVariant)"
                >
                  {{ item.badge }}
                </span>
                <span
                  class="inline-flex h-8 w-8 items-center justify-center rounded-full shrink-0 text-ink"
                  aria-hidden="true"
                >
                  <span
                    class="material-symbols-outlined text-title-lg transition-transform duration-state-change"
                    :class="{ 'rotate-180': isOpen(item.id) }"
                  >
                    expand_more
                  </span>
                </span>
              </div>
            </button>

            <div
              :id="`exp-panel-${item.id}`"
              class="accordion-panel"
              :data-open="isOpen(item.id)"
            >
              <div>
                <div class="px-4 pb-5 pt-3 sm:px-6 sm:pb-6 border-t border-border-stone dark:border-white/10">
                  <p class="font-body text-body-md text-muted text-pretty">
                    <template v-for="(part, idx) in item.summaryParts" :key="idx">
                      <strong v-if="part.strong" class="text-ink">{{ part.text }}</strong>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
