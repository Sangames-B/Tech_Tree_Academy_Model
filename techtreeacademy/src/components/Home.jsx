import './Home.css'

const PRINCIPLES = [
    {
        title: 'Visual First',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="7.5" cy="15.5" r="5.5" />
                <path d="m21 2-9.6 9.6" />
                <path d="m15.5 7.5 3 3L22 7l-3-3" />
            </svg>
        ),
        points: [
            'Complex concepts made interesting through explaining with clear visuals.',
            'Every lesson connects technical definitions directly to practical workplace scenarios.',
            'Conceptual understanding comes first, replacing passive slide-reading with clear frameworks.',
        ],
    },
    {
        title: 'Uncompromised Standards',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
        ),
        points: [
            'Real readiness comes from sound practical understanding rather than memorized answers.',
            'Learning centers around building strong subject knowledge through structured, practical engagement.',
            'Each module aligns closely with official objectives and industry standards.',
        ],
    },
    {
        title: 'Structured Progression',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
            </svg>
        ),
        points: [
            'Lessons are paced progressively to make foundational concepts clear before advancing.',
            'Topics follow a logical sequence that prevents learners from feeling overwhelmed.',
            'Content is defined from the ground up into structured progressions for lasting retention.',
        ],
    },
    {
        title: 'Practical Outcomes',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="10" r="3" />
                <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
            </svg>
        ),
        points: [
            'Every learning experience is designed to turn new concepts into measurable skill growth.',
            'Concepts are presented in a structured path by focusing purely on what matters.',
            'Guided learning designed to support steady progress towards creating solutions with technical clarity.',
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

export default function Home({ Logo }) {
    return (
        <>
            {/* Hero Section */}
            <section id="home" className="hero-section">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <h1 className="hero-title">
                                We help you learn <span>Cloud &amp; AI</span> through practical training and become confident in using these technolgies
                                in real-world situations.
                            </h1>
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
                    <span className="section-label">✦ What We Provide</span>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-number">01</div>
                            <h3>Corporate Trainings</h3>
                            <p>
                                Learn from practical scenarios shaped by training teams— not just
                                reading slides.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-number">02</div>
                            <h3>Cloud &amp; AI Courses</h3>
                            <p>
                                Know what to learn, in what order, and how it connects to your
                                certification.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-number">03</div>
                            <h3>Workshops</h3>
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
                        ✦ What We Stand For
                    </p>
                    <h2 className="principles-title">Our Principles Behind What We Do</h2>
                    <p className="principles-subtitle">
                        Effective technical education demands visual clarity, deep integrity,
                        thoughtful structure, and measurable impact.
                        These four core pillars shape every learning experience we build; from Cloud and AI video
                        courses to live workshops and corporate trainings. Helping teams
                        and individuals move from understanding foundational concepts to creating solutions
                        with industry standards.
                    </p>

                    <div className="principles-grid">
                        {PRINCIPLES.map((item) => (
                            <div key={item.title} className="principle-card">
                                <div>
                                    <div className="principle-icon">{item.icon}</div>
                                    <h3 className="principle-card-title">{item.title}</h3>
                                </div>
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
                            <h2 className="about-cta-title">Why we are the right fit for you?</h2>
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
        </>
    )
}
