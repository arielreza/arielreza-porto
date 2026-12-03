<script setup>
import { CERTIFICATIONS, SKILL_CATEGORIES } from '@/data/portfolio'
import SkillIcon from './SkillIcon.vue'
</script>

<template>
  <section id="credentials" class="px-4 sm:px-6 scroll-mt-20 sm:scroll-mt-24">
    <div class="max-w-6xl mx-auto flex flex-col gap-8">
      <!-- Section Header -->
      <div class="flex flex-col gap-2">
        <div v-reveal class="flex flex-col gap-2">
          <span class="font-mono text-mono-sm text-primary uppercase">
            04 // TOOLKIT, EDUCATION &amp; CREDENTIALS
          </span>
          <h2 class="font-display text-display-lg-mobile md:text-display-lg text-ink">
            Tools I ship with. Receipts that back them up.
          </h2>
        </div>
        <span v-reveal="100" class="reveal-line block h-px w-full bg-ink mt-3" aria-hidden="true" />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <!-- Categorized Icon-Powered Skills & Tech Stack Matrix -->
        <div v-reveal="40" class="lg:col-span-12">
          <article class="rounded-md border border-ink dark:border-white/12 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 p-5 sm:p-7 flex flex-col gap-6 swiss-card-lift min-w-0">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-mono-sm text-primary uppercase">
                TECH STACK &amp; TOOLKIT
              </span>
              <span class="font-mono text-mono-sm text-muted">
                WEB ENGINEERING • DATA • LIVE PERFORMANCE
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                v-for="(category, catIdx) in SKILL_CATEGORIES"
                :key="category.id"
                class="flex flex-col gap-3.5"
              >
                <div class="flex flex-col gap-2">
                  <div class="flex items-center justify-between">
                    <span class="font-mono text-mono-sm text-ink uppercase">
                      {{ category.code }} // {{ category.label }}
                    </span>
                    <span class="font-mono text-mono-sm text-muted tabular-nums">
                      {{ String(category.items.length).padStart(2, '0') }}
                    </span>
                  </div>
                  <span
                    v-reveal="100 + catIdx * 80"
                    class="reveal-line block h-px w-full bg-border-stone dark:bg-white/12"
                    aria-hidden="true"
                  />
                </div>

                <div class="flex flex-wrap gap-2">
                  <div
                    v-for="(skill, skillIdx) in category.items"
                    :key="skill.id"
                    v-reveal="80 + catIdx * 70 + skillIdx * 45"
                  >
                    <div
                      class="skill-pill group inline-flex items-center gap-2 rounded-sm border border-border-stone dark:border-white/15 bg-[#F5F3EE] dark:bg-[#18181C] text-[#0D0D0D] dark:text-[#F5F3EE] px-3 py-2 select-none"
                      :style="{
                        '--brand-color': skill.brandColor,
                        '--brand-color-dark': skill.brandColorDark || skill.brandColor,
                        '--brand-glow': skill.glowColor,
                        '--brand-glow-dark': skill.glowColorDark || skill.glowColor,
                      }"
                    >
                      <span class="skill-icon-wrap flex items-center justify-center shrink-0">
                        <SkillIcon :id="skill.id" />
                      </span>
                      <span class="skill-pill-label font-mono text-mono-sm text-[#0D0D0D] dark:text-[#F5F3EE] whitespace-nowrap">
                        {{ skill.name }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- Education -->
        <div v-reveal="90" class="lg:col-span-5 flex min-w-0">
          <article class="w-full min-w-0 rounded-md border border-ink dark:border-white/12 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 p-5 sm:p-6 flex flex-col justify-between gap-4 swiss-card-lift">
            <span class="font-mono text-mono-sm text-muted uppercase">EDUCATION</span>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              <div class="rounded-sm border border-border-stone dark:border-white/15 bg-paper dark:bg-[#18181C] p-4 flex flex-col justify-between gap-2 transition-colors duration-state-change hover:border-ink dark:hover:border-vermilion/60">
                <div>
                  <p class="font-display text-title-md text-ink">Politeknik Negeri Malang</p>
                  <p class="font-body text-body-sm text-muted mt-0.5">
                    D4 Business Information Systems
                  </p>
                </div>
                <p class="font-mono text-mono-sm text-primary tabular-nums">2023-NOW</p>
              </div>
              <div class="rounded-sm border border-border-stone dark:border-white/15 bg-paper dark:bg-[#18181C] p-4 flex flex-col justify-between gap-2 transition-colors duration-state-change hover:border-ink dark:hover:border-vermilion/60">
                <div>
                  <p class="font-display text-title-md text-ink">Titik Nol English Course</p>
                  <p class="font-body text-body-sm text-muted mt-0.5">Pare • TOEFL Prep</p>
                </div>
                <p class="font-mono text-mono-sm text-muted">INTENSIVE ENGLISH</p>
              </div>
            </div>
          </article>
        </div>

        <!-- Verified Certifications -->
        <div v-reveal="190" class="lg:col-span-7 flex min-w-0">
          <article class="w-full min-w-0 rounded-md border border-ink dark:border-white/12 bg-white dark:bg-[#131316] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] dark:hover:border-vermilion/60 p-5 sm:p-6 flex flex-col justify-between gap-4 swiss-card-lift">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-mono-sm text-primary uppercase">
                VERIFIED CERTIFICATIONS
              </span>
              <span class="font-mono text-mono-sm text-muted tabular-nums">
                0{{ CERTIFICATIONS.length }} CREDENTIALS
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <a
                v-for="cert in CERTIFICATIONS"
                :key="cert.id"
                :href="cert.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group rounded-sm border border-border-stone dark:border-white/15 bg-paper dark:bg-[#18181C] p-4 flex flex-col justify-between gap-3 transition-all duration-state-change hover:border-primary dark:hover:border-vermilion/60 hover:bg-white dark:hover:bg-[#222229] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="rounded-sm bg-[#EAE7DF] dark:bg-[#131316] dark:border dark:border-white/15 px-2.5 py-0.5 font-mono text-mono-sm text-[#0D0D0D] dark:text-[#F5F3EE]">
                    {{ cert.issuer }}
                  </span>
                  <span
                    class="material-symbols-outlined text-body-md text-muted group-hover:text-primary transition-colors duration-state-change"
                    aria-hidden="true"
                  >
                    north_east
                  </span>
                </div>

                <div class="flex flex-col gap-1">
                  <p class="font-display text-title-md text-ink group-hover:text-primary transition-colors duration-state-change">
                    {{ cert.title }}
                  </p>
                  <span class="font-mono text-mono-sm text-primary">Verify Credential ↗</span>
                </div>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-pill {
  transition:
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 150ms cubic-bezier(0.2, 0, 0, 1),
    background-color 150ms cubic-bezier(0.2, 0, 0, 1),
    color 150ms cubic-bezier(0.2, 0, 0, 1),
    box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .skill-pill:hover {
    transform: translateY(-2px) rotate(-0.5deg);
  }
}

.skill-icon-wrap {
  transition:
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) and (pointer: fine) {
  .skill-pill:hover .skill-icon-wrap {
    transform: scale(1.12);
    filter: drop-shadow(0 0 7px var(--brand-glow, rgba(230, 57, 0, 0.25)));
  }
}

@media (prefers-reduced-motion: reduce) {
  .skill-pill,
  .skill-icon-wrap {
    transition: none;
  }

  .skill-pill:hover,
  .skill-pill:hover .skill-icon-wrap {
    transform: none;
    filter: none;
  }
}
</style>
