import { BookCallButton } from "@/components/BookCall";

export function Contact() {
  return (
    <section id="contact" className="site-section contact-section" aria-labelledby="contact-title">
      <div className="site-container">
        <div className="cta-band">
          <svg className="cta-botanical" viewBox="0 0 120 148" fill="none" aria-hidden="true">
            <path d="M63 114C65 88 61 53 38 24m23 65c-8-11-22-17-36-18m39 21c10-19 20-30 36-38M61 73c7-16 12-29 10-51" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M52 51C23 57 14 32 15 15c21 0 41 12 37 36Zm-8 30C21 85 11 76 6 62c17-7 34-1 38 19Zm31-8c0-22 17-29 34-29-3 18-15 29-34 29Zm-8-28c-12-13-8-28 6-39 11 14 9 28-6 39Z" fill="currentColor" opacity=".72" />
            <path d="M42 108h42l-7 32H49l-7-32Z" fill="var(--color-apricot)" stroke="var(--color-ink-line)" strokeWidth="1.5" />
            <path d="M37 107h52v8H37z" fill="var(--color-apricot)" stroke="var(--color-ink-line)" strokeWidth="1.5" />
          </svg>
          <div className="cta-copy">
            <p className="eyebrow">Let’s work together</p>
            <h2 id="contact-title" className="section-title">Have a project in mind?</h2>
            <p className="lead">Tell me what you’re building and where you could use a hand.</p>
          </div>
          <div className="actions" id="book"><BookCallButton className="button button--primary" /></div>
        </div>
      </div>
    </section>
  );
}
