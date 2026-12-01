<script setup>
defineProps({
  id: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <!-- Vue.js -->
  <svg v-if="id === 'vue'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path d="M2 3h4.2L12 13.1 17.8 3H22L12 20.4 2 3z" fill="#42B883" />
    <path d="M6.2 3h3.6L12 6.8 14.2 3h3.6L12 13.1 6.2 3z" fill="#35495E" />
  </svg>

  <!-- React -->
  <svg v-else-if="id === 'react'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <circle cx="12" cy="12" r="2.1" fill="#149ECA" />
    <g fill="none" stroke="#149ECA" stroke-width="1.45">
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </g>
  </svg>

  <!-- Vuetify -->
  <svg v-else-if="id === 'vuetify'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path d="M3 4h4.5L12 13.8V21L3 4z" fill="#7BC6FF" />
    <path d="M21 4h-4.5L12 13.8V21L21 4z" fill="#1867C0" />
    <path d="M8.5 4h7L12 11.5 8.5 4z" fill="#1697F6" />
  </svg>

  <!-- Tailwind CSS -->
  <svg v-else-if="id === 'tailwind'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path
      d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.85 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.15 14.46 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.85 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.15 9.46 12 7 12z"
      fill="#06B6D4"
    />
  </svg>

  <!-- JavaScript (ES6+) -->
  <svg v-else-if="id === 'javascript'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
    <path
      d="M13.5 16.9c.4.65.92 1.13 1.84 1.13.77 0 1.26-.39 1.26-.92 0-.64-.51-.87-1.36-1.24l-.47-.2c-1.35-.58-2.25-1.3-2.25-2.82 0-1.4 1.07-2.47 2.74-2.47 1.19 0 2.04.41 2.66 1.5l-1.46.94c-.32-.58-.67-.81-1.2-.81-.55 0-.9.35-.9.81 0 .56.35.79 1.15 1.14l.47.2c1.59.68 2.49 1.38 2.49 2.94 0 1.69-1.32 2.61-3.1 2.61-1.74 0-2.86-.83-3.41-1.91l1.54-.9zM7.6 17.05c.29.52.56.96 1.2.96.61 0 1-.24 1-1.17v-6.3h1.86v6.33c0 1.92-1.12 2.79-2.76 2.79-1.48 0-2.34-.77-2.78-1.69l1.48-.92z"
      fill="#0D0D0D"
    />
  </svg>

  <!-- HTML5 / CSS3 -->
  <svg v-else-if="id === 'html-css'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path d="M3 3l1.6 16.2L12 21.5l7.4-2.3L21 3H3z" fill="#E34F26" />
    <path d="M12 4.6v15.2l5.8-1.8L19 4.6H12z" fill="#EF652A" />
    <path d="M7.3 8h9.4l-.3 2.4H9.6l.2 2.2h6.3l-.5 5-3.6 1-3.6-1-.2-2.6h2.2l.1 1.2 1.5.4 1.5-.4.2-2.1H7.9L7.3 8z" fill="#FFFFFF" />
  </svg>

  <!-- Flutter -->
  <svg v-else-if="id === 'flutter'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path d="M13.8 2.5L4.3 12l2.9 2.9L19.6 2.5h-5.8z" fill="#54C5F8" />
    <path d="M13.8 11.2L8.7 16.3l2.9 2.9 8-8h-5.8z" fill="#54C5F8" />
    <path d="M11.6 19.2l2.2 2.3h5.8l-5.1-5.2-2.9 2.9z" fill="#01579B" />
    <path d="M8.7 16.3l2.9-2.9 2.9 2.9-2.9 2.9-2.9-2.9z" fill="#29B6F6" />
  </svg>

  <!-- Dart -->
  <svg v-else-if="id === 'dart'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path d="M3.5 9.5L6.8 6.2v11l-3.3-3.3V9.5z" fill="#00D2B8" />
    <path d="M6.8 6.2h8.4l5.3 5.3v6.3l-3.3 2.7H9.8L6.8 17.2V6.2z" fill="#0175C2" />
    <path d="M6.8 6.2h8.4l5.3 5.3h-8.4L6.8 6.2z" fill="#29B6F6" />
    <path d="M12.1 11.5h8.4v6.3l-3.3 2.7-5.1-9z" fill="#02569B" />
  </svg>

  <!-- Figma -->
  <svg v-else-if="id === 'figma'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path d="M8.5 2a3.5 3.5 0 0 0 0 7H12V2H8.5z" fill="#F24E1E" />
    <path d="M12 2v7h3.5a3.5 3.5 0 1 0 0-7H12z" fill="#FF7262" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" fill="#1ABCFE" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" fill="#A259FF" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" fill="#0ACF83" />
  </svg>

  <!-- Laravel -->
  <svg v-else-if="id === 'laravel'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path
      d="M21.4 8.2l-3.7-2.1a.6.6 0 0 0-.6 0l-3.7 2.1a.6.6 0 0 0-.3.5v4.1l-3.2 1.8V6.3a.6.6 0 0 0-.3-.5L5.9 3.7a.6.6 0 0 0-.6 0L1.6 5.8a.6.6 0 0 0-.3.5v8.7a.6.6 0 0 0 .3.5l7.4 4.3a.6.6 0 0 0 .6 0l7.4-4.3a.6.6 0 0 0 .3-.5v-2.4l4.1-2.4a.6.6 0 0 0 .3-.5V8.7a.6.6 0 0 0-.3-.5zM5.6 4.9l2.8 1.6-2.8 1.6-2.8-1.6 2.8-1.6zm-3.1 2.7l2.5 1.4v7l-2.5-1.4v-7zm7.1 10.7l-6.2-3.6 2.5-1.4 3.7 2.1a.6.6 0 0 0 .6 0l3.7-2.1 2.5 1.4-6.8 3.6zm7.8-10.9l2.8 1.6-2.8 1.6-2.8-1.6 2.8-1.6zm-3.1 2.7l2.5 1.4v2.1l-2.5 1.4v-4.9z"
      fill="#FF2D20"
    />
  </svg>

  <!-- PHP -->
  <svg v-else-if="id === 'php'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill="#777BB4" />
    <text
      x="12"
      y="14.3"
      text-anchor="middle"
      fill="#FFFFFF"
      font-family="monospace"
      font-size="7.2"
      font-weight="700"
    >
      php
    </text>
  </svg>

  <!-- Supabase -->
  <svg v-else-if="id === 'supabase'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path d="M13.5 21.3c-.5.6-1.5.25-1.5-.52V13.5h8.1c1.1 0 1.7 1.3.98 2.13L13.5 21.3z" fill="#3ECF8E" />
    <path d="M10.5 2.7c.5-.6 1.5-.25 1.5.52v7.28H3.9c-1.1 0-1.7-1.3-.98-2.13L10.5 2.7z" fill="#249361" />
  </svg>

  <!-- PostgreSQL -->
  <svg v-else-if="id === 'postgresql'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path
      d="M17.2 4.3c-1.6-.9-3.4-.6-5.2.3-1.8-.9-3.6-1.2-5.2-.3C4.4 5.7 3.6 9.5 4.8 13c.8 2.2 2.2 3.8 4 4.3.7.2 1.3 0 1.6-.5.2 1.4.8 3.1 2.2 3.4 1.3.3 2-.9 2-2.2 0-.9-.2-1.9-.2-2.7.5-.1 1-.3 1.4-.6 1.8-1.1 3-3.4 3.4-6 .4-2-.4-3.7-2-4.4z"
      fill="#4169E1"
    />
    <circle cx="9.6" cy="9.5" r="1" fill="#FFFFFF" />
    <circle cx="14.4" cy="9.5" r="1" fill="#FFFFFF" />
    <path d="M12 11.2v5.4" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" />
  </svg>

  <!-- MySQL -->
  <svg v-else-if="id === 'mysql'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path
      d="M2.2 14.2c1-1.2 2-2.4 3-3.6.6-2.2 2.4-3.8 5-4.4L11.6 3.6l1 2.4c3.8.2 6.6 2.6 7 7l2.4.8c-1.4 1-2.2 1.4-3 1.4.4 1 .8 2.2 1.4 3.4-1.8-.8-2.8-2.2-3.2-3.8-1-4-3.6-5.4-6.8-5-2.2.4-3.6 1.8-5 3.8-1 .9-2.2 1-3.2.6z"
      fill="#4479A1"
    />
    <path
      d="M5 19.1c4.5-1.5 9.2-1.5 13.7 0"
      fill="none"
      stroke="#00758F"
      stroke-width="1.8"
      stroke-linecap="round"
    />
    <circle cx="6.2" cy="10.8" r="0.85" fill="#FFFFFF" />
  </svg>

  <!-- SQL / T-SQL -->
  <svg v-else-if="id === 'sql-tsql'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#CC2927" />
    <path d="M4.5 6v4.2c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6c0 1.55-3.36 2.8-7.5 2.8S4.5 7.55 4.5 6z" fill="#B91C1C" />
    <path d="M4.5 11.8V16c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-4.2c0 1.55-3.36 2.8-7.5 2.8s-7.5-1.25-7.5-2.8z" fill="#991B1B" />
  </svg>

  <!-- Python -->
  <svg v-else-if="id === 'python'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path
      d="M11.9 2.5c-4.2 0-3.9 1.8-3.9 1.8v1.9h4v.6H6.4S3.5 6.5 3.5 11.1c0 4.6 2.5 4.4 2.5 4.4h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.8s.4-2.3-4.8-2.3zm-2.3 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"
      fill="#3776AB"
    />
    <path
      d="M12.1 21.5c4.2 0 3.9-1.8 3.9-1.8v-1.9h-4v-.6h5.6s2.9.3 2.9-4.3c0-4.6-2.5-4.4-2.5-4.4h-1.5v2.1s.1 2.5-2.5 2.5H9.7s-2.4 0-2.4 2.3v3.8s-.4 2.3 4.8 2.3zm2.3-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"
      fill="#FFD43B"
    />
  </svg>

  <!-- Apache Spark -->
  <svg v-else-if="id === 'spark'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path
      d="M16.2 2.5l-1.9 5.9 5.5 2.7-6.1 1.7.8 6.4-4-5-5.6 2.4 3.5-5.3L4.5 6.8l6.1 1.1L16.2 2.5z"
      fill="#E25A1C"
    />
    <circle cx="15.2" cy="10.8" r="1.4" fill="#FFFFFF" />
  </svg>

  <!-- Rekordbox -->
  <svg v-else-if="id === 'rekordbox'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#0072CE" />
    <circle cx="12" cy="12" r="5.5" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="22 6" />
    <circle cx="12" cy="12" r="2.1" fill="#FFFFFF" />
  </svg>

  <!-- Serato DJ Pro -->
  <svg v-else-if="id === 'serato'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#0D0D0D" />
    <path
      d="M7.5 14.5c1.5 1.8 4.2 2 6.2 1 1.7-.8 2.4-2.3 1.4-3.4-.9-1-2.8-.9-4.5-1.3-1.6-.4-2.7-1.2-2.3-2.6.4-1.4 2.1-2.3 4.2-2.2 1.6.1 3 .7 3.9 1.7"
      fill="none"
      stroke="#00AEEF"
      stroke-width="2.1"
      stroke-linecap="round"
    />
  </svg>

  <!-- Pioneer CDJ / XDJ -->
  <svg v-else-if="id === 'pioneer-cdj'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#1A1A1A" />
    <circle cx="12" cy="11.5" r="6" fill="#0D0D0D" stroke="#E63900" stroke-width="1.6" />
    <circle cx="12" cy="11.5" r="2.2" fill="#FFFFFF" />
    <circle cx="6.2" cy="18.2" r="1.1" fill="#E63900" />
    <rect x="14.5" y="17.4" width="4" height="1.6" rx="0.8" fill="#A8A29E" />
  </svg>

  <!-- CapCut -->
  <svg v-else-if="id === 'capcut'" viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
    <path
      d="M4.5 6.5l7.5 4.2 7.5-4.2v2.9L14.3 12l5.2 2.6v2.9L12 13.3l-7.5 4.2v-2.9L9.7 12 4.5 9.4V6.5z"
      class="fill-ink"
    />
    <path d="M5.5 5h13M5.5 19h13" stroke="#E63900" stroke-width="1.8" stroke-linecap="round" />
  </svg>
</template>
