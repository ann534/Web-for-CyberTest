import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: "Build Something Beautiful",
      subtitle: "Crafting digital experiences that matter",
      description: "We create modern, minimal solutions that connect with your audience and drive real results."
    },
    {
      title: "Design That Works", 
      subtitle: "Function meets form in perfect harmony",
      description: "Every pixel has a purpose. Every interaction tells a story. We design with intention."
    },
    {
      title: "Results That Matter",
      subtitle: "Delivering measurable impact for your business", 
      description: "We don't just build websites. We build experiences that convert visitors into customers."
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const features = [
    {
      title: "Fast Performance",
      description: "Built with Vite for lightning-fast development and optimized builds.",
      icon: "⚡"
    },
    {
      title: "Modern Design",
      description: "Clean, responsive design that works perfectly on all devices.",
      icon: "🎨"
    },
    {
      title: "React 18",
      description: "Leveraging the latest React features for optimal user experience.",
      icon: "⚛️"
    },
    {
      title: "SEO Ready",
      description: "Built with SEO best practices for better search visibility.",
      icon: "🔍"
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span>New</span>
              <span>Available for new projects</span>
            </div>
            
            <h1 className="hero-title">
              {slides[currentSlide].title}
            </h1>
            
            <h2 className="hero-subtitle">
              {slides[currentSlide].subtitle}
            </h2>
            
            <p className="hero-description">
              {slides[currentSlide].description}
            </p>
            
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/services" className="btn btn-secondary">
                Our Services
              </Link>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-image">
              <div className="image-placeholder">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop&crop=center&auto=format&q=80" 
                  alt="Modern workspace with laptop and design elements"
                  className="hero-img"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Us</h2>
            <p>We focus on what matters most to deliver exceptional results</p>
          </div>
          
          <div className="grid grid-3">
            <div className="feature-card card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3>Premium Quality</h3>
              <p>Every project receives our highest level of attention to detail and craftsmanship.</p>
            </div>
            
            <div className="feature-card card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>
                </svg>
              </div>
              <h3>Fast Delivery</h3>
              <p>We understand deadlines. Quick turnaround without compromising on quality.</p>
            </div>
            
            <div className="feature-card card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                </svg>
              </div>
              <h3>Reliable Support</h3>
              <p>Ongoing support and maintenance to keep your project running smoothly.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Let's discuss your project and see how we can help bring your vision to life.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Start a Project</Link>
              <Link to="/services" className="btn btn-secondary">View Services</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home