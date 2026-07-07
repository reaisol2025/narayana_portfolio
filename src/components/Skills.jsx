import { skillCategories } from '../data/content';
import Reveal from './Reveal';
import SkillIcon from './SkillIcon';

function getSkillName(skill) {
  return typeof skill === 'string' ? skill : skill.name;
}

function getSkillIconKey(skill) {
  return typeof skill === 'object' && skill.icon ? skill.icon : null;
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <Reveal className="section-header section-header--center">
        <p className="eyebrow">Explore my</p>
        <h2>Practical Skills</h2>
        <p className="section-sub">
          Technologies and practices I use to design, build, and ship reliable
          software.
        </p>
      </Reveal>
      <div className="skills__grid">
        {skillCategories.map((cat, i) => (
          <Reveal
            key={cat.title}
            variant="scale"
            delay={(i % 3) * 0.08}
            className="skills__card"
          >
            <h3>{cat.title}</h3>
            <ul>
              {cat.items.map((skill) => {
                const name = getSkillName(skill);
                const iconKey = getSkillIconKey(skill);

                return (
                  <li key={name} title={name}>
                    <SkillIcon icon={iconKey} name={name} />
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
