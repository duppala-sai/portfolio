import { certifications, education } from '../data/portfolio';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education" title="Education & certifications">
      <div className="edu-grid">
        <div className="edu">
          {education.map((e) => (
            <div className="edu-item" key={e.title}>
              <time>{e.period}</time>
              <h3>{e.title}</h3>
              <p>{e.place}</p>
              <b>{e.score}</b>
            </div>
          ))}
        </div>
        <div className="certs">
          <h3>Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.title}>
                <span>🏅</span> {c.title} <em>{c.issuer}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
