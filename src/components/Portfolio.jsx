import { projects } from '../data/content';
import Reveal from './Reveal';

function handlePointer(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="section portfolio">
      <Reveal className="section-header section-header--center">
        <p className="eyebrow">Have a look at</p>
        <h2>My Projects</h2>
        <p className="section-sub">
          Selected work spanning AI, GovTech, enterprise systems, and digital
          products.
        </p>
      </Reveal>
      <div className="portfolio__grid">
        {projects.map((project, i) => (
          <Reveal
            key={project.title}
            as="article"
            variant="up"
            delay={(i % 3) * 0.08}
            className="project-card"
            onMouseMove={handlePointer}
          >
            <div className="project-card__accent" />
            <p className="project-card__num">
              {String(i + 1).padStart(2, '0')}
            </p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
