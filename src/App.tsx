import About from './components/About';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { navLinks } from './data/portfolio';
import { useScrollState } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const sectionIds = navLinks.map((l) => l.id);

export default function App() {
  const { theme, toggle } = useTheme();
  const { scrolled, showTop, active } = useScrollState(sectionIds);

  return (
    <>
      <div className="bg-orb o1" aria-hidden="true" />
      <div className="bg-orb o2" aria-hidden="true" />

      <Navbar scrolled={scrolled} active={active} theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />

      <button
        id="top"
        className={showTop ? 'show' : ''}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}
