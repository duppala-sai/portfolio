import { profile } from '../data/portfolio';
import { useTyped } from '../hooks/useTyped';

export default function Hero() {
  const typed = useTyped(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <h1>
          Hi, I'm <span className="grad">{profile.name}</span>
        </h1>
        <h2 className="role">
          <span>{typed}</span>
          <span className="caret">|</span>
        </h2>
        <p className="lead">{profile.summary}</p>
        <div className="cta">
          <a href="#projects" className="btn">
            View my work →
          </a>
          <a href={profile.resume} className="btn ghost" download>
            Download Resume
          </a>
        </div>
        <div className="social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>

      <div className="hero-card" aria-hidden="true">
        <div className="code">
          <div className="dots"><i /><i /><i /><em>Developer.java</em></div>
          <pre>
            <span className="k">public class</span> <span className="t">Developer</span> {'{'}
            {'\n\n  '}<span className="k">public static void</span> <span className="p">main</span>(<span className="t">String</span>[] args) {'{'}
            {'\n    '}<span className="t">String</span> name = <span className="s">"{profile.shortName}"</span>;
            {'\n    '}<span className="t">String</span>[] stack = {'{'}
            {'\n      '}<span className="s">"Java"</span>, <span className="s">"Spring Boot"</span>,
            {'\n      '}<span className="s">"Angular"</span>, <span className="s">"MySQL"</span>
            {'\n    };'}
            {'\n    '}<span className="k">double</span> experience = <span className="n">1.6</span>;
            {'\n\n    '}<span className="t">System</span>.out.<span className="p">println</span>(<span className="s">"Hello, "</span> + name);
            {'\n  }'}
            {'\n}'}
          </pre>
        </div>
      </div>
    </section>
  );
}
