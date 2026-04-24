import { ref, watch } from 'vue'

const THEME_KEY = 'eventflow-theme'

function initial() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {}
  return 'dark'
}

const theme = ref(initial())

function apply(t) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', t)
  }
}

apply(theme.value)

watch(theme, v => {
  apply(v)
  try {
    localStorage.setItem(THEME_KEY, v)
  } catch {}
})

export function useTheme() {
  return {
    theme,
    toggle: () => {
      theme.value = theme.value === 'dark' ? 'light' : 'dark'
    },
    setTheme: v => {
      theme.value = v
    }
  }
}
