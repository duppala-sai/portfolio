import { skills } from '../data/portfolio';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Tools & technologies">
      <div className="skill-grid">
        {skills.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="chips">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
