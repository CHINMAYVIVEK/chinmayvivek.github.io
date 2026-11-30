"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "AI / ML projects", value: "15+" },
  { label: "Generative AI projects", value: "10+" },
  { label: "Enterprise & cloud AI deployments", value: "20+" },
];

export function HeroStats() {
  const firstCard = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const card = firstCard.current;
    if (!card) return;
    if (typeof IntersectionObserver === "undefined") {
      setEntered(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || entry.intersectionRatio < 0.25) return;
        setEntered(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <dl
      className="hero-stats"
      aria-label="Project experience"
      data-entered={entered ? "" : undefined}
    >
      {stats.map(({ label, value }, index) => (
        <div
          className="hero-stat"
          key={label}
          ref={index === 0 ? firstCard : undefined}
        >
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
