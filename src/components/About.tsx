import { about, stats } from '../data/portfolio';
import { useCountUp } from '../hooks/useCountUp';
import Section from './Section';

function Stat({ value, decimals, suffix, label, active }: (typeof stats)[number] & { active: boolean }) {
  const shown = useCountUp(value, active, decimals);
  return (
    <li>
      <strong>
        {shown}
        {suffix}
      </strong>
      <span>{label}</span>
    </li>
  );
}

export default function About() {
  return (
    <Section id="about" title="Building reliable software with a touch of AI">
      {(inView) => (
        <div className="about">
          <div className="about-text">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="stats">
            {stats.map((s) => (
              <Stat key={s.label} {...s} active={inView} />
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
