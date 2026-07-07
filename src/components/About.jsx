import { experience, profile } from '../data/content';
import { companyLogos } from '../data/companyLogos';
import profilePhoto from '../assets/profile.jpg';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section about">
      <Reveal className="section-header">
        <p className="eyebrow">Want to know me</p>
        <h2>About Me</h2>
        <p className="section-sub">
          Experience across enterprise software, GovTech, AI products, and
          entrepreneurship.
        </p>
      </Reveal>

      <div className="about__grid">
        <Reveal variant="left" className="about__visual">
          <div className="about__orbit" aria-hidden="true">
            {companyLogos.map((logo) => (
              <div
                key={logo.slug}
                className={`about__logo-bubble about__logo-bubble--${logo.size}`}
                style={{
                  '--bubble-x': logo.x,
                  '--bubble-y': logo.y,
                  '--bubble-delay': logo.delay,
                }}
                title={logo.name}
              >
                <img src={logo.src} alt={`${logo.name} logo`} />
              </div>
            ))}

            <div className="about__profile-bubble">
              <img src={profilePhoto} alt={profile.name} />
            </div>
          </div>

          {companyLogos.length === 0 && (
            <p className="about__logo-hint">
              Add company logos to <code>src/assets/company-logos/</code>
            </p>
          )}
        </Reveal>

        <div className="timeline">
          <Reveal as="h3" className="timeline__heading">
            Experience
          </Reveal>
          {experience.map((job, i) => (
            <Reveal
              key={`${job.company}-${job.period}`}
              variant="right"
              delay={i * 0.08}
              className="timeline__item"
            >
              <div className="timeline__marker" />
              <div className="timeline__card">
                <h4>{job.role}</h4>
                <p className="timeline__meta">
                  <span className="timeline__company">{job.company}</span> ·{' '}
                  {job.period}
                </p>
                <ul>
                  {job.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {job.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
