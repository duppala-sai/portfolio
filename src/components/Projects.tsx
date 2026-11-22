import { projects } from '../data/portfolio';
import Section from './Section';

export default function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <div className="icon">{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
