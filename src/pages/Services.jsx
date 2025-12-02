import { useState } from 'react'
import './Services.css'

function Services() {
  const [selectedService, setSelectedService] = useState(null)

  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "Custom React applications built with modern best practices",
      icon: "🌐",
      features: [
        "React 18 with latest features",
        "Responsive design",
        "Performance optimization",
        "SEO-friendly structure"
      ],
      price: "Starting at $2,500"
    },
    {
      id: 2,
      title: "UI/UX Design",
      description: "Beautiful and intuitive user interfaces that convert",
      icon: "🎨",
      features: [
        "User research and analysis",
        "Wireframing and prototyping", 
        "Visual design systems",
        "Usability testing"
      ],
      price: "Starting at $1,200"
    },
    {
      id: 3,
      title: "E-commerce Solutions",
      description: "Complete online stores with payment integration",
      icon: "🛒",
      features: [
        "Shopping cart functionality",
        "Payment gateway integration",
        "Inventory management",
        "Order tracking system"
      ],
      price: "Starting at $4,000"
    },
    {
      id: 4,
      title: "Mobile App Development",
      description: "Cross-platform mobile apps using React Native",
      icon: "📱",
      features: [
        "iOS and Android apps",
        "Native performance",
        "Push notifications",
        "App store deployment"
      ],
      price: "Starting at $8,000"
    },
    {
      id: 5,
      title: "API Development",
      description: "RESTful APIs and backend services",
      icon: "⚙️",
      features: [
        "RESTful API design",
        "Database integration",
        "Authentication systems",
        "API documentation"
      ],
      price: "Starting at $1,800"
    },
    {
      id: 6,
      title: "Maintenance & Support",
      description: "Ongoing support and maintenance services",
      icon: "🔧",
      features: [
        "Regular updates",
        "Bug fixes and patches",
        "Performance monitoring",
        "24/7 support"
      ],
      price: "Starting at $500/month"
    }
  ]

  const process = [
    {
      step: 1,
      title: "Discovery",
      description: "We understand your requirements and goals through detailed consultation."
    },
    {
      step: 2,
      title: "Planning",
      description: "We create a comprehensive project plan with timelines and milestones."
    },
    {
      step: 3,
      title: "Design",
      description: "Our designers create beautiful mockups and prototypes for your approval."
    },
    {
      step: 4,
      title: "Development",
      description: "Our developers bring the designs to life with clean, efficient code."
    },
    {
      step: 5,
      title: "Testing",
      description: "Rigorous testing ensures your application works flawlessly across all devices."
    },
    {
      step: 6,
      title: "Launch",
      description: "We deploy your application and provide ongoing support and maintenance."
    }
  ]

  return (
    <div className="services">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive web development solutions tailored to your needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <h2>What We Offer</h2>
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-price">{service.price}</div>
                <button 
                  className="learn-more-btn"
                  onClick={() => setSelectedService(service)}
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h2>Our Process</h2>
          <div className="process-grid">
            {process.map((item, index) => (
              <div key={index} className="process-item">
                <div className="process-number">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Start Your Project?</h2>
          <p>Let's discuss how we can help bring your ideas to life</p>
          <button className="cta-button">Get Free Quote</button>
        </div>
      </section>

      {/* Service Modal */}
      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-modal"
              onClick={() => setSelectedService(null)}
            >
              ×
            </button>
            <div className="modal-header">
              <div className="modal-icon">{selectedService.icon}</div>
              <h3>{selectedService.title}</h3>
            </div>
            <p className="modal-description">{selectedService.description}</p>
            <div className="features-list">
              <h4>What's Included:</h4>
              <ul>
                {selectedService.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="modal-price">{selectedService.price}</div>
            <button className="contact-btn">Contact Us</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Services