import { useState } from 'react';
import { navLinks, profile } from '../data/portfolio';

interface Props {
  scrolled: boolean;
  active: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({ scrolled, active, theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <nav id="menu" className={open ? 'open' : ''}>
        {navLinks.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={active === l.id ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button id="theme" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          ◐
        </button>
        <a href={profile.resume} className="btn small" download>
          Resume
        </a>
        <button id="burger" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          ☰
        </button>
      </div>
    </header>
  );
}
