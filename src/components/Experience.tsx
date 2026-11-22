import { Fragment } from 'react';
import { experience } from '../data/portfolio';
import Section from './Section';

/** Renders **bold** segments inside a plain string. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Where I've worked">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.period}>
            <time>{job.period}</time>
            <h3>
              {job.title} <span>· {job.company}</span>
            </h3>
            <ul>
              {job.points.map((p) => (
                <li key={p}>
                  <Rich text={p} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
