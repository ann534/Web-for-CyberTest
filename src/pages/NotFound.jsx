import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found">
      <SEO 
        title="Page Not Found - React Website"
        description="The page you're looking for doesn't exist."
      />
      
      <div className="not-found-container">
        <div className="not-found-content">
          <div className="error-animation">
            <div className="error-number">4</div>
            <div className="error-circle">
              <div className="error-face">
                <div className="error-eyes">
                  <div className="error-eye"></div>
                  <div className="error-eye"></div>
                </div>
                <div className="error-mouth"></div>
              </div>
            </div>
            <div className="error-number">4</div>
          </div>
          
          <h1>Page Not Found</h1>
          <p>
            Oops! The page you're looking for seems to have wandered off into the digital void. 
            Don't worry, it happens to the best of us!
          </p>
          
          <div className="not-found-actions">
            <Link to="/" className="home-button">
              🏠 Go Home
            </Link>
            <button 
              onClick={() => window.history.back()} 
              className="back-button"
            >
              ← Go Back
            </button>
          </div>
          
          <div className="helpful-links">
            <h3>Maybe you're looking for:</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/contact">Contact Information</Link></li>
              <li><Link to="/blog">Latest Blog Posts</Link></li>
            </ul>
          </div>
          
          <div className="search-suggestion">
            <p>Or try searching for what you need:</p>
            <div className="search-placeholder">
              <input 
                type="text" 
                placeholder="Search our website..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    // This would integrate with your search functionality
                    alert('Search functionality would be implemented here')
                  }
                }}
              />
              <button>Search</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound