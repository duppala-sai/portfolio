import { profile } from '../data/portfolio';
import Section from './Section';

const cards = [
  { icon: '✉️', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: '📞', label: 'Phone', value: profile.phone, href: profile.phoneHref, external: false },
  { icon: '💼', label: 'LinkedIn', value: 'duppala-sai-lakshmi', href: profile.linkedin, external: true },
  { icon: '💻', label: 'GitHub', value: 'duppala-sai', href: profile.github, external: true },
];

export default function Contact() {
  return (
    <Section id="contact" title="Let's build something together" className="contact">
      <p className="muted">Have a role or project in mind? My inbox is open.</p>
      <div className="contact-cards">
        {cards.map((c) => (
          <a
            key={c.label}
            className="c-card"
            href={c.href}
            {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span>{c.icon}</span>
            <div>
              <small>{c.label}</small>
              {c.value}
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
