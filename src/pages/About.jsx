import { useState } from 'react'
import './About.css'

function About() {
  const [activeTab, setActiveTab] = useState('mission')

  const teamMembers = [
    {
      name: "John Doe",
      position: "Lead Developer",
      bio: "Expert in React and modern web technologies with 8+ years of experience.",
      image: "👨‍💻"
    },
    {
      name: "Jane Smith",
      position: "UI/UX Designer", 
      bio: "Creative designer passionate about user experience and modern design principles.",
      image: "👩‍🎨"
    },
    {
      name: "Mike Johnson",
      position: "Backend Developer",
      bio: "Full-stack developer specializing in Node.js and database architecture.",
      image: "👨‍💼"
    }
  ]

  const skills = [
    { name: "React", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "CSS/SCSS", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "TypeScript", level: 75 },
    { name: "MongoDB", level: 70 }
  ]

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>We are passionate developers creating amazing web experiences with React</p>
        </div>
      </section>

      {/* Company Info Tabs */}
      <section className="company-info">
        <div className="container">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'mission' ? 'active' : ''}`}
              onClick={() => setActiveTab('mission')}
            >
              Our Mission
            </button>
            <button 
              className={`tab ${activeTab === 'vision' ? 'active' : ''}`}
              onClick={() => setActiveTab('vision')}
            >
              Our Vision
            </button>
            <button 
              className={`tab ${activeTab === 'values' ? 'active' : ''}`}
              onClick={() => setActiveTab('values')}
            >
              Our Values
            </button>
          </div>
          
          <div className="tab-content">
            {activeTab === 'mission' && (
              <div className="content-panel">
                <h3>Our Mission</h3>
                <p>
                  We strive to create exceptional web experiences that combine cutting-edge technology 
                  with user-centered design. Our mission is to help businesses and individuals establish 
                  a strong digital presence through innovative React applications that are fast, 
                  reliable, and scalable.
                </p>
              </div>
            )}
            {activeTab === 'vision' && (
              <div className="content-panel">
                <h3>Our Vision</h3>
                <p>
                  To be the leading provider of React-based web solutions, setting new standards for 
                  performance, accessibility, and user experience. We envision a web where every 
                  application is fast, intuitive, and accessible to all users regardless of their 
                  device or abilities.
                </p>
              </div>
            )}
            {activeTab === 'values' && (
              <div className="content-panel">
                <h3>Our Values</h3>
                <ul>
                  <li><strong>Quality:</strong> We never compromise on the quality of our code and design</li>
                  <li><strong>Innovation:</strong> We stay ahead of the curve with latest technologies</li>
                  <li><strong>Collaboration:</strong> We work closely with our clients as partners</li>
                  <li><strong>Accessibility:</strong> We build for everyone, ensuring inclusive design</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <div className="container">
          <h2>Our Expertise</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="member-avatar">{member.image}</div>
                <h3>{member.name}</h3>
                <p className="position">{member.position}</p>
                <p className="bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="company-stats">
        <div className="container">
          <div className="stats-wrapper">
            <div className="stat-item">
              <h3>5+</h3>
              <p>Years in Business</p>
            </div>
            <div className="stat-item">
              <h3>100+</h3>
              <p>Projects Delivered</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h3>15+</h3>
              <p>Team Members</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About