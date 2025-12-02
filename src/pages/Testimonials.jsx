import SEO from '../components/SEO'
import './Testimonials.css'

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO, TechStart Inc",
      company: "TechStart Inc",
      image: "👩‍💼",
      rating: 5,
      text: "The React website they built for us exceeded all expectations. The performance is incredible and our conversion rates have increased by 40% since launch.",
      project: "E-commerce Platform"
    },
    {
      id: 2,
      name: "Michael Chen", 
      position: "Marketing Director",
      company: "Digital Solutions",
      image: "👨‍💻",
      rating: 5,
      text: "Professional, responsive, and technically excellent. They delivered on time and the ongoing support has been fantastic. Highly recommended!",
      project: "Corporate Website"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Founder",
      company: "Creative Agency",
      image: "👩‍🎨",
      rating: 5,
      text: "Working with this team was a game-changer for our business. The React application they built is fast, beautiful, and exactly what we needed.",
      project: "Portfolio Website"
    },
    {
      id: 4,
      name: "David Thompson",
      position: "CTO",
      company: "InnovateNow",
      image: "👨‍💼",
      rating: 5,
      text: "The code quality is outstanding and the user experience is seamless. They truly understand modern web development best practices.",
      project: "SaaS Dashboard"
    },
    {
      id: 5,
      name: "Lisa Wang",
      position: "Product Manager",
      company: "NextGen Apps",
      image: "👩‍💻",
      rating: 5,
      text: "From concept to deployment, they guided us through every step. The final product is robust, scalable, and user-friendly.",
      project: "Mobile App"
    },
    {
      id: 6,
      name: "James Miller",
      position: "Business Owner",
      company: "Local Services Co",
      image: "👨‍🏢",
      rating: 5,
      text: "They transformed our outdated website into a modern, responsive platform that our customers love. Sales have increased significantly!",
      project: "Business Website"
    }
  ]

  const stats = [
    { number: "98%", label: "Client Satisfaction" },
    { number: "150+", label: "Projects Completed" },
    { number: "50+", label: "Happy Clients" },
    { number: "24/7", label: "Support Available" }
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
        ⭐
      </span>
    ))
  }

  return (
    <div className="testimonials">
      <SEO 
        title="Client Testimonials - React Website"
        description="Read what our clients say about our React development services. Success stories and reviews from satisfied customers."
        keywords="client testimonials, reviews, React development feedback, customer satisfaction"
      />
      
      {/* Hero Section */}
      <section className="testimonials-hero">
        <div className="container">
          <h1>What Our Clients Say</h1>
          <p>Don't just take our word for it. Here's what our clients have to say about working with us.</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="testimonials-section">
        <div className="container">
          <h2>Client Success Stories</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="client-info">
                    <div className="client-avatar">{testimonial.image}</div>
                    <div className="client-details">
                      <h4>{testimonial.name}</h4>
                      <p className="client-position">{testimonial.position}</p>
                      <p className="client-company">{testimonial.company}</p>
                    </div>
                  </div>
                  <div className="rating">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <blockquote className="testimonial-text">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="project-tag">
                  <span>Project: {testimonial.project}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="testimonials-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Join Our Success Stories?</h2>
            <p>Let's work together to create something amazing for your business.</p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">Start Your Project</a>
              <a href="/services" className="btn btn-outline">View Our Services</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials