import { useEffect, useState } from 'react'
import './App.css'
import LogoImage from './assets/TechTreeAcademy_NoBg.png'
import Logo from './assets/Logo.png'
import AboutUs from './AboutUs'

const PRINCIPLES = [
    {
        title: 'Clarity Over Complexity',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="7.5" cy="15.5" r="5.5" />
                <path d="m21 2-9.6 9.6" />
                <path d="m15.5 7.5 3 3L22 7l-3-3" />
            </svg>
        ),
        points: [
            'Complex Cloud and AI concepts become simple when explained visually.',
            'Every lesson connects technical definitions to real-world workplace scenarios.',
            'We prioritize genuine understanding over passive slide-reading.',
        ],
    },
    {
        title: 'Knowledge-First Approach',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
        ),
        points: [
            'Real certification readiness comes from sound judgment, not memorized answers.',
            'Our courses focus on building strong subject knowledge through structured and practical learning.',
            'Every module is designed to closely align with official exam objectives.',
        ],
    },
    {
        title: 'Purpose-Built Curriculum',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
            </svg>
        ),
        points: [
            'Each video is paced deliberately so foundational ideas click before advancing.',
            'Topics are organized in a logical sequence that prevents beginners getting overwhelmed.',
            'Every course is crafted from scratch to make dependable lessons designed for lasting retention.',
        ],
    },
    {
        title: 'Accessible, Structured Learning',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="10" r="3" />
                <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
            </svg>
        ),
        points: [
            'Quality Cloud and AI education should have a clear, welcoming starting point.',
            'Each course follows a logical, step-by-step path with zero unnecessary complexity.',
            'Free, complete video courses on YouTube lets you learn at your own pace.',
        ],
    },
]

const FIT_REASONS = [
    'We provide practical, real-world Cloud and AI classes instead of dry, 100-slide theory decks.',
    'We provide structured learning paths with foundational tracks of Cloud or AI',
    'We provide clear visual explanations and real-world scenarios for your better understanding',
]

function CheckIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    )
}

function CheckCircleIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <polyline points="9 12 11.5 14.5 16 9.5" />
        </svg>
    )
}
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
                      {/* Principles */}
                      <section className="about-principles">
                          <div className="container">
                              <p className="principles-eyebrow">
                                  <span className="principles-eyebrow-icon" aria-hidden="true">✦</span>
                                  WHAT WE STAND FOR
                              </p>
                              <h2 className="principles-title">Our Educational &amp; Leadership Principles</h2>
                              <p className="principles-subtitle">
                                  Effective technical education demands visual clarity, uncompromising integrity,
                                  thoughtful structure and open accessibility - four core pillars that shape every
                                  single video course we release so learners can move from foundational concepts to
                                  real-world confidence without shortcuts.
                              </p>

                              <div className="principles-grid">
                                  {PRINCIPLES.map((item) => (
                                      <div key={item.title} className="principle-card">
                                          <div className="principle-icon">{item.icon}</div>
                                          <h3 className="principle-card-title">{item.title}</h3>
                                          <ul className="principle-list">
                                              {item.points.map((point) => (
                                                  <li key={point}>
                                                      <span className="principle-check">
                                                          <CheckIcon />
                                                      </span>
                                                      <span>{point}</span>
                                                  </li>
                                              ))}
                                          </ul>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      </section>

                      {/* Why We Are The Right Fit / CTA */}
                      <section className="about-cta-section">
                          <div className="container">
                              <div className="about-cta-banner">
                                  <div className="about-cta-left">
                                      <h2 className="about-cta-title">Why we are the right fit for you


                                          ?</h2>
                                      <p className="about-cta-subtitle">
                                          We design our training for people who wish for their uplift in Cloud and AI
                                      </p>
                                      <ul className="fit-list">
                                          {FIT_REASONS.map((reason) => (
                                              <li key={reason} className="fit-item">
                                                  <span className="fit-icon">
                                                      <CheckCircleIcon />
                                                  </span>
                                                  <span>{reason}</span>
                                              </li>
                                          ))}
                                      </ul>
                                  </div>

                                  <div className="about-cta-card">
                                      <h3 className="about-cta-card-title">
                                          Are you preparing for your upcoming Certification Exam???
                                      </h3>
                                      <p className="about-cta-card-text">
                                          Jump straight into our Cloud and AI Certification Courses and learn at
                                          your own pace
                                      </p>
                                      <button type="button" className="about-cta-btn">
                                          View Course →
                                      </button>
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
