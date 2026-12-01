import { ref } from 'vue'

const THEME_STORAGE_KEY = 'arielreza-theme'

function getInitialDarkState() {
  if (typeof window === 'undefined') return false
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark') return true
    if (saved === 'light') return false
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return document.documentElement.classList.contains('dark')
}

const isDark = ref(getInitialDarkState())

function applyTheme(dark) {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', dark)
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // Ignore storage access errors
  }
}

export function useTheme() {
  function setDark(value) {
    isDark.value = Boolean(value)
    applyTheme(isDark.value)
  }

  function toggleTheme() {
    setDark(!isDark.value)
  }

  return {
    isDark,
    setDark,
    toggleTheme,
  }
}
