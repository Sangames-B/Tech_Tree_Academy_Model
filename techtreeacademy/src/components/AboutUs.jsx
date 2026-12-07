import './AboutUs.css'
import balachandranImg from '../assets/Balachandran_R.png'
import sangameswaranImg from '../assets/Sangameswaran_B.png'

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

function AboutUs() {
  return (
    <main className="about-page">
      {/* Intro / Hero */}
      <section className="about-hero">
        <div className="container">
          <p className="about-eyebrow">MEET OUR TEAM</p>
          <h1 className="about-title">
            The People behind
            <br />
            <span className="about-title-accent">TechTreeAcademy</span>
          </h1>
          <p className="about-subtitle">
            We don&apos;t just teach you how to pass an exam, we teach you how it actually works.
          </p>
        </div>
          </section>

      {/* Team Members */}
      <section className="about-team">
        <div className="container">
          {/* Member 1 */}
          <div className="team-row">
            <div className="team-photo-wrap">
              <img
                src={balachandranImg}
                alt="Balachandran R"
                className="team-photo"
              />
            </div>
            <div className="team-bio">
              <div className="team-name-row">
                <h2 className="team-name">Balachandran R</h2>
                <a href="#linkedin" className="team-linkedin" aria-label="Balachandran R LinkedIn">
                  in
                </a>
              </div>
              <p className="team-role">
                Founder &amp; Chief Servant Architect | Lead Azure &amp; AWS Instructor
              </p>
              <p className="team-text">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Nostrud voluptate
                pariatur est eu. Sint fuga dolorum sunt blanditiis cum et quod excepteur.
                Fuga sint laboris adipiscing elit eos incididunt sunt est consequat commodo
                laboris laboris. Rerum nam enim amet fugiat quo est possimus excepturi.
              </p>
              <p className="team-text">
                Duis voluptas nisi fugiat sint proident sint consequuntur aliquip et mollit
                molestias. Et optio est sint quae laboris officia. Eligendi temporibus et
                provident ut dolores sint qui incididunt non atque. Non deserunt nulla laborum
                est ad nostrud dolor proident et eu.
              </p>
              <p className="team-text">
                Nam nostrud id nam ipsum quidem ex et amet dolor est exercitation tempore.
                Qui velit nihi quidem aute est fuga voluptas id magna. At deleniti do dolore
                esse deserunt id cillum eiusmod quas. Qui et est qui possimus mollitia
                expedita animi est voluptas assumenda occaecat minim.
              </p>
            </div>
          </div>

          {/* Member 2 */}
          <div className="team-row team-row-reverse">
            <div className="team-bio">
              <div className="team-name-row">
                <h2 className="team-name">Sangameswran B</h2>
                <a href="#linkedin" className="team-linkedin" aria-label="Sangameswran B LinkedIn">
                  in
                </a>
              </div>
              <p className="team-role">
                Co-Founder &amp; Staff AI Solutions Architect | Course Director
              </p>
              <p className="team-text">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Nostrud voluptate
                pariatur est eu. Sint fuga dolorum sunt blanditiis cum et quod excepteur.
                Fuga sint laboris adipiscing elit eos incididunt sunt est consequat commodo
                laboris laboris. Rerum nam enim amet fugiat quo est possimus excepturi.
              </p>
              <p className="team-text">
                Duis voluptas nisi fugiat sint proident sint consequuntur aliquip et mollit
                molestias. Et optio est sint quae laboris officia. Eligendi temporibus et
                provident ut dolores sint qui incididunt non atque. Non deserunt nulla laborum
                est ad nostrud dolor proident et eu.
              </p>
              <p className="team-text">
                Nam nostrud id nam ipsum quidem ex et amet dolor est exercitation tempore.
                Qui velit nihi quidem aute est fuga voluptas id magna. At deleniti do dolore
                esse deserunt id cillum eiusmod quas. Qui et est qui possimus mollitia
                expedita animi est voluptas assumenda occaecat minim.
              </p>
            </div>
            <div className="team-photo-wrap">
              <img
                src={sangameswaranImg}
                alt="Sangameswran B"
                className="team-photo"
              />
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
                Watch on YouTube →
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AboutUs
