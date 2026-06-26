import { useState, useEffect } from 'react'

export function useTheme() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('lens-theme')
    if (saved === 'light') {
      setIsDark(false)
      document.body.classList.add('light')
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(prev => {
      const next = !prev
      document.body.classList.toggle('light', !next)
      localStorage.setItem('lens-theme', next ? 'dark' : 'light')
      return next
    })
  }

  return { isDark, toggleTheme }
}
