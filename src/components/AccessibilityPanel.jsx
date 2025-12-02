import { useState, useEffect } from 'react'
import { useAccessibility } from '../context/AccessibilityContext'
import './AccessibilityPanel.css'

function AccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const { settings, updateSetting } = useAccessibility()

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Open accessibility panel with Alt + A
      if (e.altKey && e.key === 'a') {
        e.preventDefault()
        setIsOpen(!isOpen)
      }
      
      // Close with Escape
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const fontSizes = [
    { value: 'small', label: 'Small' },
    { value: 'normal', label: 'Normal' },
    { value: 'large', label: 'Large' },
    { value: 'xl', label: 'Extra Large' }
  ]

  const contrastModes = [
    { value: 'normal', label: 'Normal Contrast' },
    { value: 'high', label: 'High Contrast' }
  ]

  return (
    <>
      {/* Accessibility Button */}
      <button 
        className="accessibility-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open accessibility options"
        aria-expanded={isOpen}
        title="Accessibility Options (Alt + A)"
      >
        ♿
      </button>

      {/* Accessibility Panel */}
      {isOpen && (
        <div className="accessibility-panel">
          <div className="panel-header">
            <h3>Accessibility Options</h3>
            <button 
              className="close-panel"
              onClick={() => setIsOpen(false)}
              aria-label="Close accessibility panel"
            >
              ✕
            </button>
          </div>

          <div className="panel-content">
            {/* Font Size */}
            <div className="option-group">
              <label className="option-label">Font Size</label>
              <div className="radio-group">
                {fontSizes.map(size => (
                  <label key={size.value} className="radio-item">
                    <input
                      type="radio"
                      name="fontSize"
                      value={size.value}
                      checked={settings.fontSize === size.value}
                      onChange={(e) => updateSetting('fontSize', e.target.value)}
                    />
                    <span className="radio-label">{size.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Contrast */}
            <div className="option-group">
              <label className="option-label">Contrast</label>
              <div className="radio-group">
                {contrastModes.map(mode => (
                  <label key={mode.value} className="radio-item">
                    <input
                      type="radio"
                      name="contrast"
                      value={mode.value}
                      checked={settings.contrast === mode.value}
                      onChange={(e) => updateSetting('contrast', e.target.value)}
                    />
                    <span className="radio-label">{mode.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Motion */}
            <div className="option-group">
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={settings.motionReduced}
                  onChange={(e) => updateSetting('motionReduced', e.target.checked)}
                />
                <span className="checkbox-label">
                  <strong>Reduce Motion</strong>
                  <br />
                  <small>Minimize animations and transitions</small>
                </span>
              </label>
            </div>

            {/* Focus Outlines */}
            <div className="option-group">
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={settings.focusOutlines}
                  onChange={(e) => updateSetting('focusOutlines', e.target.checked)}
                />
                <span className="checkbox-label">
                  <strong>Enhanced Focus Outlines</strong>
                  <br />
                  <small>Show clear focus indicators</small>
                </span>
              </label>
            </div>

            {/* Reset */}
            <div className="option-group">
              <button 
                className="reset-button"
                onClick={() => {
                  updateSetting('fontSize', 'normal')
                  updateSetting('contrast', 'normal')
                  updateSetting('motionReduced', false)
                  updateSetting('focusOutlines', true)
                }}
              >
                Reset to Defaults
              </button>
            </div>
          </div>

          <div className="panel-footer">
            <p>Press <kbd>Alt + A</kbd> to toggle this panel</p>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="accessibility-backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default AccessibilityPanel