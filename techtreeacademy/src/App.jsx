import { useEffect, useState } from 'react'
import './App.css'
import LogoImage from './assets/TechTreeAcademy_NoBg.png'
import Logo from './assets/Logo.png'
import AboutUs from './AboutUs'

function getPageFromPath(pathname) {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase()
  return normalized === '/about-us'? 'about' : 'home'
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
        <>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-title">
                Cloud and AI certification training made for real-world clarity and confidence.
              </h1>

              <div className="hero-description">
                  <p>Build confidence in Cloud &amp; AI. <br></br>
                     - Roadmaps that helps you understand with clarity
                    </p>

              </div>

              <div className="hero-buttons">
                <button type="button" className="btn-primary">
                  Watch Free Courses →
                 </button>

                 <a
                     href="/about-us"
                     className={`choose-us${activePage === 'about' ? ' active' : ''}`}
                      onClick={navigateTo('about')}
                  >
                     <button type="button" className="btn-secondary">
                         Why Choose Us
                      </button>
                    </a>
              </div>

         
            </div>

            <div className="hero-media">
             <img src={Logo} alt="LogoImage" />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section id="about" className="what-we-do">
        <div className="container">
          <span className="section-label label-mixed">What we Do</span>
          <h2 className="section-title">
            Learn for the exam. Build for the real world.
          </h2>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-number">01</div>
              <h3>Real World Industry Examples</h3>
              <p>
                Learn from practical scenarios shaped by training teams—not just
                reading slides.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-number">02</div>
              <h3>Structured Exam Roadmaps</h3>
              <p>
                Know what to learn, in what order, and how it connects to your
                certification.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-number">03</div>
              <h3>Concise and Real World Instruction</h3>
              <p>
                Get focused lessons, useful notes, and clear explanations. Make
                every hour count.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Free Course Library & CTA Section */}
      <section id="courses" className="course-library-section">
        <div className="container">
          <div className="course-library-header">
            <span className="section-label">THE FREE COURSE LIBRARY</span>
            <h2 className="section-title">
              Pick a path. Press play. Make progress.
            </h2>
            <p className="section-description">
              Complete playlists, organized around your next certification.
            </p>
          </div>

          <div className="cta-banner">
            <div className="cta-content">
              <h3>Your next milestone is one lesson away.</h3>
              <p>Find your certification path and start learning with us—for free.</p>
            </div>
            <button type="button" className="btn-primary cta-button-large">
              Explore Free Courses →
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
        </>
      )}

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
