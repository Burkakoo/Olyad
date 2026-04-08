const highlights = [
  {
    value: '3.08 / 4.0',
    label: 'CGPA in Electrical and Computer Engineering',
  },
  {
    value: '2024',
    label: 'Internship in IT support and networking',
  },
  {
    value: '468',
    label: 'Total score in the Grade 12 leaving exam',
  },
  {
    value: '91.83%',
    label: 'Average in the Grade 8 regional examination',
  },
];

const strengths = [
  'Problem solving',
  'Networking support',
  'Team collaboration',
  'Clear communication',
  'Critical thinking',
  'Time management',
];

const languages = ['English', 'Afan Oromo', 'Amharic'];

const journey = [
  {
    title: 'Madda Walabu University',
    period: '2020/21 - 2025/26',
    detail:
      'Completed a BSc in Electrical and Computer Engineering with a computer engineering focus. CGPA: 3.08/4.0.',
  },
  {
    title: 'National Exit Examination',
    period: 'March 5, 2026',
    detail:
      'Passed the national exit exam and completed final graduation requirements for engineering studies.',
  },
  {
    title: 'Early Academic Milestones',
    period: '2016 - 2021',
    detail:
      'Built a strong academic foundation through regional and national examinations, including a 91.83% Grade 8 average and a 468 Grade 12 total score.',
  },
];

const credentials = [
  {
    image: '/assets/graduation-letter.jpg',
    title: 'University Graduation Confirmation',
    text: 'Issued by Madda Walabu University to confirm completion of the BSc in Electrical and Computer Engineering.',
  },
  {
    image: '/assets/grade-12-certificate.jpg',
    title: 'Grade 12 Leaving Examination',
    text: 'Secondary school leaving certificate documenting a total score of 468 across seven subjects.',
  },
  {
    image: '/assets/grade-10-certificate.jpg',
    title: 'Grade 10 National Certificate',
    text: 'General secondary education certificate showing strong performance across science and language subjects.',
  },
  {
    image: '/assets/entrepreneurship-certificate.jpg',
    title: 'Entrepreneurship Workshop Certificate',
    text: 'Recognition for active participation in entrepreneurship training and a business idea competition workshop.',
  },
];

export default function App() {
  return (
    <div className="page">
      <div className="portfolio-shell">
        <header className="topbar panel reveal">
          <a className="brand" href="#top">
            <span className="brand-mark">OS</span>
            <span>
              <strong>Olyad Sadik Mohammed</strong>
              <small>Computer Engineering Focus</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Section navigation">
            <a href="#profile">Profile</a>
            <a href="#experience">Experience</a>
            <a href="#credentials">Credentials</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="hero panel reveal" id="top">
          <div className="hero-copy">
            <span className="eyebrow">Addis Ababa, Ethiopia</span>
            <h1>Electrical and Computer Engineering graduate ready to contribute in real-world systems.</h1>
            <p className="lead">
              I am Olyad Sadik Mohammed, a recent Madda Walabu University graduate with a
              computer engineering background, hands-on internship experience in IT support
              and networking, and a final-year project focused on smart office automation and
              energy efficiency.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="/assets/olyad-cv.docx" download>
                Download CV
              </a>
              <a className="button secondary" href="mailto:sadikoliyad@gmail.com">
                Email Me
              </a>
              <a className="button ghost" href="tel:+251920347619">
                Call: +251920347619
              </a>
            </div>

            <div className="stats-grid">
              {highlights.map((item, index) => (
                <article
                  className="stat-card reveal"
                  key={item.label}
                  style={{ '--delay': `${120 + index * 90}ms` }}
                >
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-shell">
              <img
                className="portrait"
                src="/assets/profile.jpg"
                alt="Olyad Sadik Mohammed in graduation attire"
              />
            </div>

            <div className="floating-note top">
              <span>Recent graduate</span>
              <strong>Madda Walabu University</strong>
            </div>

            <div className="floating-note bottom">
              <span>Internship focus</span>
              <strong>IT support and networking</strong>
            </div>
          </div>
        </section>

        <section className="section panel reveal" id="profile">
          <div className="section-header">
            <div>
              <span className="section-tag">Profile</span>
              <h2>Grounded in engineering, practical support, and continuous learning.</h2>
            </div>
            <p>
              My CV and certificates show an academic path built around technical growth,
              reliability, and readiness for professional responsibility.
            </p>
          </div>

          <div className="dual-grid">
            <article className="text-card accent-card">
              <h3>About Me</h3>
              <p>
                I am preparing to serve in roles related to electrical and computer engineering,
                especially where computing systems, office infrastructure, and operational
                technology meet. I enjoy solving problems, supporting teams, and applying what
                I have learned in practical environments.
              </p>
              <p>
                My academic background is supported by recommendation letters, exam
                certificates, and workshop recognition that reflect discipline, teamwork,
                communication, and initiative.
              </p>
            </article>

            <article className="text-card">
              <h3>Strengths</h3>
              <div className="chip-row">
                {strengths.map((strength) => (
                  <span className="chip" key={strength}>
                    {strength}
                  </span>
                ))}
              </div>

              <h3 className="subheading">Languages</h3>
              <div className="chip-row">
                {languages.map((language) => (
                  <span className="chip soft" key={language}>
                    {language}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section panel reveal" id="experience">
          <div className="section-header">
            <div>
              <span className="section-tag">Experience</span>
              <h2>Built through internship work and a smart automation project.</h2>
            </div>
            <p>
              The portfolio centers on the parts of your CV that are most useful for employers:
              technical support exposure, network maintenance, and engineering project work.
            </p>
          </div>

          <div className="experience-grid">
            <article className="feature-card">
              <span className="feature-kicker">Commercial Bank of Ethiopia</span>
              <h3>IT Support and Networking Intern</h3>
              <p className="meta">Main District | June 2024 - September 2024</p>
              <ul className="feature-list">
                <li>Supported internal IT operations, networking, and internet connectivity.</li>
                <li>Helped maintain routers, switches, firewalls, and related equipment.</li>
                <li>Worked closely with IT professionals to understand operational roles and responsibilities.</li>
                <li>Gained practical exposure to maintaining dependable office technology infrastructure.</li>
              </ul>
            </article>

            <article className="feature-card deep-card">
              <span className="feature-kicker">Final Year Project</span>
              <h3>Smart Office Automation System</h3>
              <p className="meta">Madda Walabu University administrative building</p>
              <ul className="feature-list">
                <li>Designed an automation concept for controlling office equipment.</li>
                <li>Focused on improving energy efficiency and smarter use of resources.</li>
                <li>Applied engineering knowledge to a practical university administration setting.</li>
                <li>Showed interest in systems thinking, automation, and real-world implementation.</li>
              </ul>
            </article>
          </div>

          <article className="recommendation-card">
            <div>
              <span className="section-tag">Recommendation</span>
              <h3>Recognized for responsibility, teamwork, and communication.</h3>
            </div>
            <p>
              A departmental recommendation letter highlights academic progress, good conduct,
              initiative in charity and training activities, and the ability to learn quickly
              while working with others.
            </p>
            <p className="reference-line">
              Reference: Toleera Tamiru, Head of Electrical and Computer Engineering,
              <a href="mailto:toleratamiru@gmail.com"> toleratamiru@gmail.com</a>,
              <a href="tel:+251953394522"> +251953394522</a>
            </p>
          </article>
        </section>

        <section className="section panel reveal">
          <div className="section-header">
            <div>
              <span className="section-tag">Journey</span>
              <h2>Academic milestones that support the portfolio story.</h2>
            </div>
            <p>
              The timeline below is drawn from the scanned certificates included in this
              project folder.
            </p>
          </div>

          <div className="journey-grid">
            {journey.map((item, index) => (
              <article
                className="journey-card reveal"
                key={item.title}
                style={{ '--delay': `${160 + index * 120}ms` }}
              >
                <span className="journey-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section panel reveal" id="credentials">
          <div className="section-header">
            <div>
              <span className="section-tag">Credentials</span>
              <h2>Documents and achievements behind the portfolio.</h2>
            </div>
            <p>
              These scanned records reinforce the professional profile with academic and
              training evidence.
            </p>
          </div>

          <div className="credentials-grid">
            {credentials.map((credential, index) => (
              <article
                className="credential-card reveal"
                key={credential.title}
                style={{ '--delay': `${180 + index * 120}ms` }}
              >
                <img src={credential.image} alt={credential.title} />
                <div className="credential-copy">
                  <h3>{credential.title}</h3>
                  <p>{credential.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section panel contact-panel reveal" id="contact">
          <div>
            <span className="section-tag">Contact</span>
            <h2>Open to engineering, IT support, and technical operations opportunities.</h2>
            <p>
              If you want someone with recent academic training, internship exposure, and a
              strong willingness to learn and contribute, let&apos;s connect.
            </p>
          </div>

          <div className="contact-actions">
            <a className="contact-link" href="mailto:sadikoliyad@gmail.com">
              sadikoliyad@gmail.com
            </a>
            <a className="contact-link" href="tel:+251920347619">
              +251920347619
            </a>
            <span className="contact-link muted">Addis Ababa, Ethiopia</span>
          </div>
        </section>
      </div>
    </div>
  );
}
