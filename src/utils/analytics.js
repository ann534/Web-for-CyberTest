// Analytics utility functions
class Analytics {
  static isEnabled() {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) return false
    const preferences = JSON.parse(consent)
    return preferences.analytics
  }

  static trackPageView(path, title) {
    if (!this.isEnabled()) return
    
    // Example implementation - replace with your analytics service
    console.log('Page view tracked:', { path, title, timestamp: new Date() })
    
    // Google Analytics 4 example:
    // if (window.gtag) {
    //   window.gtag('event', 'page_view', {
    //     page_title: title,
    //     page_location: window.location.href,
    //     page_path: path
    //   })
    // }
  }

  static trackEvent(action, category, label, value) {
    if (!this.isEnabled()) return
    
    console.log('Event tracked:', { action, category, label, value, timestamp: new Date() })
    
    // Google Analytics 4 example:
    // if (window.gtag) {
    //   window.gtag('event', action, {
    //     event_category: category,
    //     event_label: label,
    //     value: value
    //   })
    // }
  }

  static trackUserInteraction(element, action) {
    if (!this.isEnabled()) return
    
    const data = {
      element: element.tagName.toLowerCase(),
      action,
      text: element.textContent?.substring(0, 50) || '',
      timestamp: new Date()
    }
    
    console.log('User interaction tracked:', data)
  }

  static trackError(error, errorInfo) {
    // Error tracking is always enabled for debugging
    console.error('Error tracked:', { error: error.toString(), errorInfo, timestamp: new Date() })
    
    // Send to error tracking service
    // Example: Sentry, LogRocket, etc.
  }

  static trackPerformance() {
    if (!this.isEnabled()) return
    
    // Track Core Web Vitals
    if ('web-vital' in window) {
      window.webVitals.getCLS(this.trackWebVital)
      window.webVitals.getFID(this.trackWebVital)
      window.webVitals.getFCP(this.trackWebVital)
      window.webVitals.getLCP(this.trackWebVital)
      window.webVitals.getTTFB(this.trackWebVital)
    }
  }

  static trackWebVital(metric) {
    console.log('Web Vital tracked:', metric)
    // Send to analytics service
  }
}

// SEO utility functions
export const SEOUtils = {
  generateMetaTags: (data) => ({
    title: data.title || "React Website - Modern Web Development Solutions",
    description: data.description || "Professional React development services...",
    keywords: data.keywords || "React, web development, JavaScript",
    ogTitle: data.ogTitle || data.title,
    ogDescription: data.ogDescription || data.description,
    ogImage: data.ogImage || "/og-image.png",
    ogUrl: data.ogUrl || window.location.href,
    twitterTitle: data.twitterTitle || data.title,
    twitterDescription: data.twitterDescription || data.description,
    twitterImage: data.twitterImage || data.ogImage || "/og-image.png"
  }),

  generateBreadcrumbs: (pathname) => {
    const paths = pathname.split('/').filter(Boolean)
    return paths.map((path, index) => ({
      name: path.charAt(0).toUpperCase() + path.slice(1),
      url: '/' + paths.slice(0, index + 1).join('/')
    }))
  },

  generateStructuredData: (type, data) => {
    const baseData = {
      "@context": "https://schema.org",
      "@type": type
    }

    switch (type) {
      case 'Organization':
        return {
          ...baseData,
          name: data.name || "React Website",
          url: data.url || window.location.origin,
          logo: data.logo || `${window.location.origin}/logo.png`,
          description: data.description,
          contactPoint: data.contactPoint,
          address: data.address
        }

      case 'Article':
        return {
          ...baseData,
          headline: data.headline,
          author: {
            "@type": "Person",
            name: data.author
          },
          datePublished: data.datePublished,
          dateModified: data.dateModified,
          description: data.description,
          image: data.image
        }

      default:
        return baseData
    }
  }
}

// Performance utility functions
export const PerformanceUtils = {
  debounce: (func, wait) => {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  },

  throttle: (func, limit) => {
    let inThrottle
    return function() {
      const args = arguments
      const context = this
      if (!inThrottle) {
        func.apply(context, args)
        inThrottle = true
        setTimeout(() => inThrottle = false, limit)
      }
    }
  },

  lazyLoad: (target, callback) => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          callback(entry.target)
          observer.unobserve(entry.target)
        }
      })
    })
    
    observer.observe(target)
    return observer
  },

  preloadImage: (src) => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = src
    })
  },

  measurePerformance: (name, fn) => {
    const start = performance.now()
    const result = fn()
    const end = performance.now()
    console.log(`${name} took ${end - start} milliseconds`)
    return result
  }
}

// Accessibility utility functions
export const A11yUtils = {
  trapFocus: (element) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleTabKeyPress = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus()
            e.preventDefault()
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus()
            e.preventDefault()
          }
        }
      }
    }

    element.addEventListener('keydown', handleTabKeyPress)
    firstElement.focus()

    return () => {
      element.removeEventListener('keydown', handleTabKeyPress)
    }
  },

  announceToScreenReader: (message) => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.style.position = 'absolute'
    announcement.style.left = '-10000px'
    announcement.style.width = '1px'
    announcement.style.height = '1px'
    announcement.style.overflow = 'hidden'
    
    document.body.appendChild(announcement)
    announcement.textContent = message
    
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  },

  getContrastRatio: (foreground, background) => {
    // Simplified contrast ratio calculation
    const getLuminance = (color) => {
      const rgb = color.match(/\d+/g)
      const [r, g, b] = rgb.map(c => {
        c = c / 255
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }

    const l1 = getLuminance(foreground)
    const l2 = getLuminance(background)
    const lighter = Math.max(l1, l2)
    const darker = Math.min(l1, l2)
    
    return (lighter + 0.05) / (darker + 0.05)
  }
}

// Form validation utilities
export const ValidationUtils = {
  email: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  },

  phone: (phone) => {
    const re = /^\+?[\d\s\-\(\)]{10,}$/
    return re.test(phone)
  },

  required: (value) => {
    return value && value.trim().length > 0
  },

  minLength: (value, min) => {
    return value && value.length >= min
  },

  maxLength: (value, max) => {
    return !value || value.length <= max
  },

  url: (url) => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }
}

export default Analytics