"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import type { ProjectCategory } from "@/data/types";
import { projectCategories } from "@/data/projectCategories";

type Filter = "all" | ProjectCategory;
const filters = ["all", "ai", "enterprise", "fintech"] as const;
type FilterItem = { id: string; categories: ProjectCategory[]; card: ReactNode };

export function ProjectFilters({ items }: { items: FilterItem[] }) {
  const [active, setActive] = useState<Filter>("all");
  const pendingTarget = useRef<string | null>(null);
  const visible = active === "all" ? items : items.filter(({ categories }) => categories.includes(active));

  useEffect(() => {
    if (active === "all") {
      if (pendingTarget.current) {
        document.getElementById(pendingTarget.current)?.scrollIntoView();
        pendingTarget.current = null;
      }
      return;
    }

    // A link from elsewhere on the page can target a project the filter removed.
    function showLinkedProject(hash: string) {
      if (!hash.startsWith("#")) return;
      const targetId = hash.slice(1);
      if (document.getElementById(targetId)) return;
      if (items.some(({ id }) => `project-${id}` === targetId)) {
        pendingTarget.current = targetId;
        setActive("all");
      }
    }
    const onHashChange = () => showLinkedProject(location.hash);
    const onSameHashClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const href = event.target instanceof Element ? event.target.closest("a")?.getAttribute("href") : null;
      if (href && href === location.hash) showLinkedProject(href);
    };
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onSameHashClick);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onSameHashClick);
    };
  }, [active, items]);

  return (
    <section id="project-gallery" className="project-gallery" aria-labelledby="project-gallery-title">
      <h3 id="project-gallery-title" className="project-group-title">More projects</h3>
      <div className="project-filter-bar">
        <div className="project-filter-chips" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => (
            <button key={filter} type="button" className="project-filter-chip" aria-pressed={filter === active} aria-controls="project-results" onClick={() => setActive(filter)}>{filter === "all" ? "All" : projectCategories[filter]}</button>
          ))}
        </div>
        <p className="caption" role="status">{visible.length} of {items.length} projects</p>
      </div>
      <div id="project-results" className="projects-grid">
        {visible.map(({ card }) => card)}
      </div>
    </section>
  );
}
