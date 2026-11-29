import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .reverse();
    const lastSection = sections[0];
    if (!lastSection) return;

    const updateActiveSection = () => {
      const root = document.documentElement;
      const viewportHeight = root.clientHeight;
      const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const readingLine = Math.min(scrollPadding + 1, viewportHeight - 1);
      const atPageEnd = window.scrollY >= root.scrollHeight - viewportHeight - 1;

      const current = sections.find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        if (top <= readingLine && bottom > readingLine) return true;

        // A short last section can be visible without ever reaching the reading line.
        return atPageEnd && section === lastSection && top < viewportHeight && bottom > readingLine;
      });

      setActiveSection(current?.id ?? null);
    };

    const observer = new ResizeObserver(updateActiveSection);
    sections.forEach((section) => observer.observe(section));
    observer.observe(document.body);
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sectionIds]);

  return activeSection;
}
