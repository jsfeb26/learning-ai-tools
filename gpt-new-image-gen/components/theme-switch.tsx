"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeSwitch() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const [currentTheme, setCurrentTheme] = React.useState<string | null>(null)

  React.useEffect(() => {
    setMounted(true)
    
    // Check localStorage for explicit theme preference
    const storedTheme = localStorage.getItem('theme')
    
    if (storedTheme === 'light' || storedTheme === 'dark') {
      // Use stored preference and sync with next-themes
      setCurrentTheme(storedTheme)
      setTheme(storedTheme)
    } else {
      // Fall back to system theme, but don't store it
      const fallbackTheme = systemTheme || 'light'
      setCurrentTheme(fallbackTheme)
      setTheme(fallbackTheme)
    }
  }, [systemTheme, setTheme])

  if (!mounted || !currentTheme) {
    return (
      <div className="w-12 h-6 bg-gray-300 rounded-full animate-pulse" />
    )
  }

  const isDark = currentTheme === 'dark'

  const handleToggle = () => {
    const newTheme = isDark ? 'light' : 'dark'
    setCurrentTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    setTheme(newTheme)
  }

  return (
    <button
      onClick={handleToggle}
      className="relative w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full p-1 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div
        className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-200 flex items-center justify-center ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <Moon className="w-2.5 h-2.5 text-gray-700" />
        ) : (
          <Sun className="w-2.5 h-2.5 text-yellow-500" />
        )}
      </div>
    </button>
  )
}