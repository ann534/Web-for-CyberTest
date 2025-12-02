import { Link, useLocation } from 'react-router-dom'
import './Breadcrumbs.css'

function Breadcrumbs({ customPaths = {} }) {
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter(x => x)

  const pathNameMap = {
    '': 'Home',
    'about': 'About Us',
    'services': 'Our Services',
    'contact': 'Contact Us',
    'blog': 'Blog',
    'testimonials': 'Testimonials',
    'privacy': 'Privacy Policy',
    'terms': 'Terms of Service',
    ...customPaths
  }

  if (pathnames.length === 0) {
    return null
  }

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link to="/" className="breadcrumb-link">
            <span className="breadcrumb-home">🏠</span>
            <span className="breadcrumb-text">Home</span>
          </Link>
        </li>
        {pathnames.map((pathname, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`
          const isLast = index === pathnames.length - 1
          const displayName = pathNameMap[pathname] || pathname.charAt(0).toUpperCase() + pathname.slice(1)

          return (
            <li key={pathname} className="breadcrumb-item">
              <span className="breadcrumb-separator">›</span>
              {isLast ? (
                <span className="breadcrumb-current" aria-current="page">
                  {displayName}
                </span>
              ) : (
                <Link to={routeTo} className="breadcrumb-link">
                  {displayName}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs