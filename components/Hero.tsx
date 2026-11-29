import { BookCallButton } from "@/components/BookCall";
import { Portrait } from "@/components/ui/Portrait";
import { SocialLinks } from "@/components/ui/SocialLinks";

const stats = [
  { label: "AI / ML projects", value: "15+" },
  { label: "Generative AI projects", value: "10+" },
  { label: "Enterprise & cloud AI deployments", value: "20+" },
];

export function Hero() {
  return (
    <section id="hero" className="site-section hero" aria-labelledby="hero-title">
      <div className="site-container hero-grid">
        <div id="about" className="hero-copy">
          <p className="eyebrow hero-kicker"><span>Hello, I’m</span></p>
          <h1 id="hero-title" className="display-name" tabIndex={-1}>Chinmay <span>Vivek<svg viewBox="0 0 136 16" aria-hidden="true"><path d="M3 12C31 4 57 3 73 5s-11 6-5 6 31-9 64-7" /></svg></span></h1>
          <p className="hero-role">I build <em>AI and software</em><br className="hero-role-break" /> for startups.</p>
          <p id="profile" className="lead">From language models trained on AWS to an open-source ERP framework in Go.</p>
          <div className="actions">
            <a className="button button--primary" href="#projects">View my work <span aria-hidden="true">→</span></a>
            <BookCallButton className="button button--outline" />
          </div>
          <div className="hero-meta"><SocialLinks /><p className="caption">Bangalore, India<br />IIT Jodhpur</p></div>
        </div>
        <div className="hero-visual">
          <Portrait hero />
          <div className="hero-note" aria-hidden="true">
            Build it.<br />Make it useful.
            <svg viewBox="0 0 56 35"><path d="M3 3c4 14 18 23 46 22m-9-8 11 8-10 7" /></svg>
          </div>
          <dl className="hero-stats" aria-label="Project experience">
            {stats.map(({ label, value }) => (
              <div className="hero-stat" key={label}>
                <dt>{label}</dt><dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
