import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
const STORAGE_KEY = 'holora-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch (e) {
    // localStorage unavailable (privacy mode, etc.) — fall through to system preference.
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Site-wide dark mode: reads system preference on first load (via the
// anti-flash script in index.html + this provider), persists the user's
// explicit choice in localStorage, and toggles the `dark` class on <html>
// so every `dark:` Tailwind variant across the app responds to it.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch (e) {
      // ignore write failures
    }
  }, [theme])

  // Follow system preference changes live, but only for users who haven't
  // made an explicit choice yet (i.e. nothing persisted at first render).
  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    function handleChange(e) {
      let hasExplicitChoice = false
      try {
        hasExplicitChoice = Boolean(window.localStorage.getItem(STORAGE_KEY + '-explicit'))
      } catch (err) {
        hasExplicitChoice = false
      }
      if (!hasExplicitChoice) setTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener ? mq.addEventListener('change', handleChange) : mq.addListener(handleChange)
    return () => {
      mq.removeEventListener ? mq.removeEventListener('change', handleChange) : mq.removeListener(handleChange)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY + '-explicit', '1')
    } catch (e) {
      // ignore
    }
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  const selectTheme = useCallback((next) => {
    try {
      window.localStorage.setItem(STORAGE_KEY + '-explicit', '1')
    } catch (e) {
      // ignore
    }
    setTheme(next)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: selectTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a <ThemeProvider>')
  }
  return ctx
}
