"use client";

import { useEffect, useState } from "react";
import { SocialIcon } from "@/components/ui/SocialLinks";
import { fetchRepositoryStats, type RepositoryStats } from "@/lib/github";

const count = new Intl.NumberFormat("en");

export function GitHubStatsBar({ repository }: { repository: string }) {
  const [stats, setStats] = useState<RepositoryStats | "unavailable" | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8_000);
    let active = true;
    fetchRepositoryStats(repository, controller.signal)
      .then(
        (result) => { if (active) setStats(result); },
        () => { if (active) setStats("unavailable"); },
      )
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [repository]);

  return (
    <a className="github-stats-bar" href={`https://github.com/${repository}`} target="_blank" rel="noopener noreferrer">
      <span className="github-stats-bar__label"><SocialIcon type="github" /> GitHub</span>
      <span className="github-stats-bar__metrics">
        {stats && stats !== "unavailable" ? (
          <>
            {stats.language && <span>{stats.language}</span>}
            <span>{count.format(stats.stars)} {stats.stars === 1 ? "star" : "stars"}</span>
            <span>{count.format(stats.forks)} {stats.forks === 1 ? "fork" : "forks"}</span>
          </>
        ) : stats === "unavailable" ? "Live stats unavailable" : "View repository stats"}
      </span>
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> for {repository} (opens in a new tab)</span>
    </a>
  );
}
