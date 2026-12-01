<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    required: true,
  },
  imgClass: {
    type: String,
    default: 'w-full h-full object-cover',
  },
  fallbackCode: {
    type: String,
    default: 'ZA',
  },
  fallbackLabel: {
    type: String,
    default: '',
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const hasError = ref(!props.src)

watch(
  () => props.src,
  (newSrc) => {
    hasError.value = !newSrc
  },
)

function handleError() {
  hasError.value = true
}
</script>

<template>
  <img
    v-if="src && !hasError"
    :src="src"
    :alt="alt"
    :class="imgClass"
    loading="lazy"
    @error="handleError"
  />
  <div
    v-else
    role="img"
    :aria-label="alt"
    class="w-full h-full flex flex-col items-center justify-center bg-jet-elevated text-on-jet select-none overflow-hidden relative"
  >
    <div
      class="absolute inset-0 opacity-20"
      style="
        background-image:
          linear-gradient(to right, #2e2e2e 1px, transparent 1px),
          linear-gradient(to bottom, #2e2e2e 1px, transparent 1px);
        background-size: 20px 20px;
      "
      aria-hidden="true"
    />
    <span
      class="relative font-mono font-semibold tracking-wider text-vermilion"
      :class="compact ? 'text-mono-sm' : 'text-headline-md'"
    >
      {{ fallbackCode }}
    </span>
    <span
      v-if="fallbackLabel && !compact"
      class="relative mt-1 px-2 text-center font-mono text-mono-sm text-jet-muted"
    >
      {{ fallbackLabel }}
    </span>
  </div>
</template>
