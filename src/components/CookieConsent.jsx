import { useState, useEffect } from 'react'
import './CookieConsent.css'

function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)
  const [preferences, setPreferences] = useState({
    necessary: true, // Always true, can't be disabled
    analytics: false,
    marketing: false,
    functional: false
  })
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      // Load saved preferences
      const savedPreferences = JSON.parse(consent)
      setPreferences(savedPreferences)
      loadScripts(savedPreferences)
    }
  }, [])

  const loadScripts = (prefs) => {
    // Load analytics scripts if accepted
    if (prefs.analytics) {
      // Example: Google Analytics
      // gtag('config', 'GA_TRACKING_ID')
      console.log('Analytics enabled')
    }

    // Load marketing scripts if accepted
    if (prefs.marketing) {
      // Example: Facebook Pixel, Google Ads
      console.log('Marketing cookies enabled')
    }

    // Load functional scripts if accepted
    if (prefs.functional) {
      // Example: Chat widgets, embedded content
      console.log('Functional cookies enabled')
    }
  }

  const acceptAll = () => {
    const newPrefs = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true
    }
    savePreferences(newPrefs)
  }

  const acceptSelected = () => {
    savePreferences(preferences)
  }

  const declineAll = () => {
    const newPrefs = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false
    }
    savePreferences(newPrefs)
  }

  const savePreferences = (prefs) => {
    localStorage.setItem('cookie-consent', JSON.stringify(prefs))
    setPreferences(prefs)
    setIsVisible(false)
    loadScripts(prefs)
  }

  const handlePreferenceChange = (type) => {
    if (type === 'necessary') return // Can't change necessary cookies
    
    setPreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }))
  }

  if (!isVisible) return null

  return (
    <div className="cookie-consent">
      <div className="cookie-banner">
        <div className="cookie-content">
          <div className="cookie-header">
            <h3>🍪 We use cookies</h3>
            <p>
              We use cookies and similar technologies to enhance your browsing experience, 
              analyze site traffic, and provide personalized content. 
            </p>
          </div>

          {!showDetails ? (
            <div className="cookie-actions">
              <button 
                className="btn-accept-all"
                onClick={acceptAll}
              >
                Accept All
              </button>
              <button 
                className="btn-decline"
                onClick={declineAll}
              >
                Decline All
              </button>
              <button 
                className="btn-customize"
                onClick={() => setShowDetails(true)}
              >
                Customize
              </button>
            </div>
          ) : (
            <div className="cookie-details">
              <div className="cookie-categories">
                <div className="cookie-category">
                  <label className="category-header">
                    <input
                      type="checkbox"
                      checked={preferences.necessary}
                      disabled
                    />
                    <div className="category-info">
                      <h4>Necessary Cookies</h4>
                      <p>Essential for the website to function properly. Cannot be disabled.</p>
                    </div>
                  </label>
                </div>

                <div className="cookie-category">
                  <label className="category-header">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={() => handlePreferenceChange('analytics')}
                    />
                    <div className="category-info">
                      <h4>Analytics Cookies</h4>
                      <p>Help us understand how visitors use our website to improve performance.</p>
                    </div>
                  </label>
                </div>

                <div className="cookie-category">
                  <label className="category-header">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={() => handlePreferenceChange('marketing')}
                    />
                    <div className="category-info">
                      <h4>Marketing Cookies</h4>
                      <p>Used to deliver personalized ads and track advertising effectiveness.</p>
                    </div>
                  </label>
                </div>

                <div className="cookie-category">
                  <label className="category-header">
                    <input
                      type="checkbox"
                      checked={preferences.functional}
                      onChange={() => handlePreferenceChange('functional')}
                    />
                    <div className="category-info">
                      <h4>Functional Cookies</h4>
                      <p>Enable enhanced functionality like chat support and embedded content.</p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="cookie-actions">
                <button 
                  className="btn-accept-selected"
                  onClick={acceptSelected}
                >
                  Accept Selected
                </button>
                <button 
                  className="btn-back"
                  onClick={() => setShowDetails(false)}
                >
                  ← Back
                </button>
              </div>
            </div>
          )}

          <div className="cookie-links">
            <a href="/privacy" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="/cookies" target="_blank" rel="noopener noreferrer">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent