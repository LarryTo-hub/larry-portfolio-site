import SmartImage from "@/components/smart-image";
import ThemeToggle from "@/components/theme-toggle";
import {
  achievements,
  credentials,
  experiences,
  navItems,
  profile,
  projects,
  skills,
  trustSignals,
} from "@/data/portfolio";

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: "https://example.com",
    jobTitle: profile.title,
    email: profile.email,
    sameAs: [profile.linkedin],
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-row">
          <a href="#home" className="brand" aria-label="Go to top">
            <span className="monogram-mark" aria-hidden="true">
              ℒ𝒯
            </span>
            <span>{profile.name}</span>
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section id="home" className="hero container reveal">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">Personal Brand Portfolio</p>
              <h1>{profile.heroHeadline}</h1>
              <p className="hero-copy">{profile.heroStatement}</p>
              <div className="hero-actions">
                <a href="#work" className="button button-primary">
                  View Selected Work
                </a>
                <a
                  href={profile.linkedin}
                  className="button button-ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  className="button button-ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
            <aside className="portrait-card" aria-label="Professional headshot">
              <div className="portrait-frame">
                <SmartImage
                  src="/assets/headshot.png"
                  fallbackSrc="/assets/headshot-placeholder.svg"
                  alt="Larry To professional headshot"
                  fill
                  sizes="(max-width: 900px) 70vw, 360px"
                />
              </div>
              <p>Computer Scientist, Data Scientist, and Engineer</p>
            </aside>
          </div>
        </section>

        <section id="work" className="container section reveal">
          <div className="section-head">
            <p className="eyebrow">Selected Work</p>
            <h2>Case studies with practical AI outcomes.</h2>
          </div>
          <div className="project-list" role="list">
            {projects.map((project, index) => (
              <article key={project.title} className="project-card" role="listitem">
                <p className="project-index">0{index + 1}</p>
                <div>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <p className="impact-line">{project.impact}</p>
                  <ul className="stack" aria-label={`${project.title} technology stack`}>
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href={project.href}
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View project
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="container section reveal">
          <div className="section-head">
            <p className="eyebrow">About</p>
            <h2>Technical depth, delivered with product discipline.</h2>
          </div>
          <div className="about-grid">
            <p>{profile.about}</p>
            <aside className="trust-box" aria-label="Trust signals">
              <h3>Trust Signals</h3>
              <ul>
                {trustSignals.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="experience" className="container section reveal">
          <div className="section-head">
            <p className="eyebrow">Experience</p>
            <h2>Resume highlights and academic foundation.</h2>
          </div>
          <div className="timeline">
            {experiences.map((item) => (
              <article key={`${item.org}-${item.role}-${item.period}`} className="timeline-item">
                <p className="period">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="org">{item.org}</p>
                  <p>{item.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container section reveal" aria-labelledby="skills-heading">
          <div className="section-head">
            <p className="eyebrow">Expertise</p>
            <h2 id="skills-heading">Core capabilities across AI and data science.</h2>
          </div>
          <ul className="chip-grid">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className="container section reveal" aria-labelledby="achievements-heading">
          <div className="section-head">
            <p className="eyebrow">Achievements</p>
            <h2 id="achievements-heading">Proof points that reinforce execution.</h2>
          </div>
          <ul className="achievement-list">
            {achievements.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="container section reveal" aria-labelledby="credentials-heading">
          <div className="section-head">
            <p className="eyebrow">Credentials</p>
            <h2 id="credentials-heading">Verified academic and certification milestones.</h2>
          </div>
          <div className="credential-grid">
            {credentials.map((item) => (
              <article key={item.title} className="credential-card">
                <p className="credential-date">{item.date}</p>
                <h3>{item.title}</h3>
                <p className="org">{item.issuer}</p>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
          <div className="credential-media-grid" aria-label="Credential proof images">
            <figure className="media-card">
              <div className="media-frame">
                <SmartImage
                  src="/assets/cornell-certificate.jpg"
                  fallbackSrc="/assets/certificate-placeholder.svg"
                  alt="Cornell Machine Learning Foundations Certificate"
                  fill
                  sizes="(max-width: 900px) 92vw, 520px"
                />
              </div>
              <figcaption>Cornell Machine Learning Foundations Certificate</figcaption>
            </figure>
            <figure className="media-card">
              <div className="media-frame">
                <SmartImage
                  src="/assets/ttu-degree.jpg"
                  fallbackSrc="/assets/degree-placeholder.svg"
                  alt="Texas Tech University Bachelor of Science degree"
                  fill
                  sizes="(max-width: 900px) 92vw, 520px"
                />
              </div>
              <figcaption>Texas Tech University Bachelor of Science Degree</figcaption>
            </figure>
          </div>
        </section>

        <section id="contact" className="container section reveal contact">
          <p className="eyebrow">Contact</p>
          <h2>Let us connect.</h2>
          <p>
            Open to full-time roles, internships, and apprenticeships while completing an M.S. in
            Data Science at UT Austin.
          </p>
          <div className="hero-actions">
            <a href={`mailto:${profile.email}`} className="button button-primary">
              {profile.email}
            </a>
            <a
              href={profile.github}
              className="button button-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              className="button button-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <p>{profile.name}</p>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </div>
  );
}
