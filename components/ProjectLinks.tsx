import type { Project } from "@/data/types";
import { SocialIcon } from "@/components/ui/SocialLinks";
import { sumeruRepository } from "@/lib/github";

function destination(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const href = value.trim();
    url.pathname = url.pathname.replace(/\/+$/, "");
    return { href, key: url.href };
  } catch {
    return null;
  }
}

function ExternalIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 5h6v6m0-6-8 8m-2-8H5v14h14v-4" />
    </svg>
  );
}

export function ProjectLinks({
  project,
  repository = null,
}: {
  project: Project;
  repository?: string | null;
}) {
  const demo = destination(project.links.demo);
  const github = destination(project.links.github);
  const demoIsRepository =
    repository &&
    demo &&
    sumeruRepository(demo.href)?.toLowerCase() === repository.toLowerCase();
  const distinctDemo =
    demo && demo.key !== github?.key && !demoIsRepository ? demo : null;
  const githubAction = repository ? null : github;
  if (!distinctDemo && !githubAction) return null;

  return (
    <div
      className="project-actions"
      role="group"
      aria-label={`${project.title} links`}
    >
      {distinctDemo && (
        <a
          className="button button--primary project-action"
          href={distinctDemo.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalIcon /> Visit site
          <span className="sr-only">
            {" "}
            for {project.title} (opens in a new tab)
          </span>
        </a>
      )}
      {githubAction && (
        <a
          className="button button--outline project-action"
          href={githubAction.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <SocialIcon type="github" /> GitHub
          <span className="sr-only">
            {" "}
            for {project.title} (opens in a new tab)
          </span>
        </a>
      )}
    </div>
  );
}
