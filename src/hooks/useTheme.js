import { useEffect, useState } from 'react'

const KEY = 'paniii-theme'
const read = () => document.documentElement.dataset.theme || 'light'

// Light by default (matches the brand reference); remembers the visitor's choice.
export function useTheme() {
  const [theme, setTheme] = useState(read)
  useEffect(() => {
    const onChange = () => setTheme(read())
    window.addEventListener('themechange', onChange)
    return () => window.removeEventListener('themechange', onChange)
  }, [])
  const toggle = () => {
    const next = read() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem(KEY, next) } catch { /* storage may be blocked */ }
    window.dispatchEvent(new Event('themechange'))
  }
  return [theme, toggle]
}
