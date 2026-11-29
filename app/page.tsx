import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { TechnicalStack } from "@/components/TechnicalStack";
import { profileJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />
      <Hero />
      <Expertise />
      <TechnicalStack />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
