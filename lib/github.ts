export function sumeruRepository(href: string) {
  try {
    const url = new URL(href);
    if (url.origin !== "https://github.com") return null;
    const path = url.pathname.replace(/^\/|\/+$/g, "");
    if (path.toLowerCase() === "projectmeru") return "ProjectMeru/sumeru";
    return /^[\w-]+\/[\w.-]+$/.test(path) ? path : null;
  } catch {
    return null;
  }
}

export type RepositoryStats = { stars: number; forks: number; language: string | null };

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

export async function fetchRepositoryStats(repository: string, signal: AbortSignal): Promise<RepositoryStats> {
  const path = repository.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`https://api.github.com/repos/${path}`, {
    signal,
    credentials: "omit",
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

  const data = await response.json();
  if (!isCount(data?.stargazers_count) || !isCount(data?.forks_count)) {
    throw new Error("GitHub did not return repository counts");
  }
  return {
    stars: data.stargazers_count,
    forks: data.forks_count,
    language: typeof data.language === "string" && data.language ? data.language : null,
  };
}
