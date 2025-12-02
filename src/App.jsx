import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AccessibilityProvider } from './context/AccessibilityContext'
import { ThemeProvider } from './context/ThemeContext'
import { usePageTracking } from './hooks'
import ErrorBoundary from './components/ErrorBoundary'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Breadcrumbs from './components/Breadcrumbs'
import AccessibilityPanel from './components/AccessibilityPanel'
import CookieConsent from './components/CookieConsent'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import Testimonials from './pages/Testimonials'
import NotFound from './pages/NotFound'
import './App.css'

function PageTracker() {
  usePageTracking()
  return null
}

function App() {
  return (
    <ThemeProvider>
      <AccessibilityProvider>
        <ErrorBoundary>
          <Router>
            <PageTracker />
            <div className="App">
            <Navbar />
            <Breadcrumbs />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <AccessibilityPanel />
            <CookieConsent />
          </div>
        </Router>
      </ErrorBoundary>
    </AccessibilityProvider>
    </ThemeProvider>
  )
}

export default App