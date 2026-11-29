import { navigation } from "@/lib/navigation";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div>
          <a className="wordmark" href="#hero">Chinmay<span className="wordmark-dot" aria-hidden="true">.</span><span className="sr-only"> Vivek</span></a>
          <p>© 2026 Chinmay Vivek</p>
        </div>
        <div>
          <nav aria-label="Footer" className="footer-nav">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
        <div className="footer-social">
          <SocialLinks />
          <a className="text-link" href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
