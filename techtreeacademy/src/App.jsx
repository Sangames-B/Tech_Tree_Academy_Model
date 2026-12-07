import { useEffect, useState } from 'react'
import './App.css'
import LogoImage from './assets/TechTreeAcademy_NoBg.png'
import Logo from './assets/Logo.png'
import AboutUs from './components/AboutUs'
import Home from './components/Home'

function getPageFromPath(pathname) {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase()
  return normalized === '/about-us' ? 'about' : 'home'
}

function App() {
  const [activePage, setActivePage] = useState(() => getPageFromPath(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateTo = (page) => (e) => {
    e.preventDefault()
    const targetPath = page === 'about' ? '/about-us' : '/'
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath)
    }
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page">
      {/* Header */}
      <header className="header">
        <div className="container header-container">
          <a href="/" className="logo" onClick={navigateTo('home')}>
            <span className="logo-icon"><img src={LogoImage} alt="LogoImage" /></span>
          </a>

          <nav className="nav">
            <a
              href="/"
              className={`nav-link${activePage === 'home' ? ' active' : ''}`}
              onClick={navigateTo('home')}
            >
              Home
            </a>
            <a
              href="/about-us"
              className={`nav-link${activePage === 'about' ? ' active' : ''}`}
              onClick={navigateTo('about')}
            >
              About Us
            </a>
            <a
              href="/#blogs"
              className="nav-link"
            >
              Blogs
            </a>
            <a
              href="/#courses"
              className="nav-link"
            >
              Courses
            </a>
            <a
              href="/#services"
              className="nav-link"
            >
              Services
            </a>
            <a
              href="#contact-us"
              className="nav-link"
            >
              Contact Us
            </a>
          </nav>
        </div>
      </header>

      {activePage === 'about' ? (
        <AboutUs />
      ) : (
        <Home Logo={Logo} />
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <a href="/" className="logo footer-logo" onClick={navigateTo('home')}>
                <span className="logo-icon"><img src={LogoImage} alt="LogoImage" /></span>
                <span className="logo-text">TechTreeAcademy</span>
              </a>
              <p>Practical skills. Clear roadmaps.</p>
              <p>Your next certification starts here.</p>
            </div>

            <div className="footer-column">
              <h4>KNOW US</h4>
              <ul>
                <li><a href="/" onClick={navigateTo('home')}>Home</a></li>
                <li><a href="/#courses" onClick={navigateTo('home')}>Free Courses</a></li>
                <li><a href="/about-us" className={`about-us-page${activePage === 'about' ? ' active' : ''}`} onClick={navigateTo('about')}>Meet Our Team / Why Us</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>KEEP LEARNING</h4>
              <ul>
                <li><a href="#youtube">YouTube channel ↗</a></li>
                <li><a href="#linkedin">LinkedIn ↗</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 TechTreeAcademy. All rights reserved.</p>
            <p>Built for your next chapter.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
