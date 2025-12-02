import { createContext, useContext, useState, useEffect } from 'react'

const AccessibilityContext = createContext()

export function AccessibilityProvider({ children }) {
  const [settings, setSettings] = useState({
    fontSize: 'normal', // small, normal, large, xl
    contrast: 'normal', // normal, high
    motionReduced: false,
    screenReader: false,
    focusOutlines: true
  })

  useEffect(() => {
    // Load saved settings from localStorage
    const savedSettings = localStorage.getItem('accessibility-settings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }

    // Detect user preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSettings(prev => ({ ...prev, motionReduced: true }))
    }

    if (window.matchMedia('(prefers-contrast: high)').matches) {
      setSettings(prev => ({ ...prev, contrast: 'high' }))
    }
  }, [])

  useEffect(() => {
    // Save settings to localStorage
    localStorage.setItem('accessibility-settings', JSON.stringify(settings))

    // Apply settings to document
    const root = document.documentElement
    
    // Font size
    root.classList.remove('font-small', 'font-normal', 'font-large', 'font-xl')
    root.classList.add(`font-${settings.fontSize}`)

    // Contrast
    root.classList.remove('contrast-normal', 'contrast-high')
    root.classList.add(`contrast-${settings.contrast}`)

    // Motion
    if (settings.motionReduced) {
      root.classList.add('motion-reduced')
    } else {
      root.classList.remove('motion-reduced')
    }

    // Focus outlines
    if (settings.focusOutlines) {
      root.classList.add('focus-outlines')
    } else {
      root.classList.remove('focus-outlines')
    }
  }, [settings])

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <AccessibilityContext.Provider value={{ settings, updateSetting }}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider')
  }
  return context
}