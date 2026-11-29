import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { Project } from "@/data/types";
import { ProjectCard } from "./ProjectCard";

const project: Project = {
  id: "example",
  title: "Example project",
  description: "A documented project.",
  category: ["enterprise"],
  image: { icon: "analytics", src: "/assets/img/project-covers/real-time-analytics-dashboard.svg", alt: "An example dashboard" },
  tag: { text: "Analytics" },
  technologies: ["Go"],
  links: { demo: "https://example.com/demo", github: "https://github.com/example/project" },
};

const actions = (links: Project["links"]) =>
  [...renderToStaticMarkup(<ProjectCard project={{ ...project, links }} />).matchAll(/<a\b([^>]+)>(.*?)<\/a>/g)];

test("project links identify the live site and GitHub with labeled icons", () => {
  const links = actions(project.links);
  assert.equal(links.length, 2);
  assert.match(links[0][1], /href="https:\/\/example\.com\/demo"/);
  assert.match(links[0][2], /<svg\b[\s\S]*Visit site/);
  assert.match(links[1][1], /href="https:\/\/github\.com\/example\/project"/);
  assert.match(links[1][2], /<svg\b[\s\S]*GitHub/);
  for (const [, attributes, contents] of links) {
    assert.match(attributes, /target="_blank" rel="noopener noreferrer"/);
    assert.match(contents, /opens in a new tab/);
  }
});

test("projects omit placeholder links and do not duplicate a shared GitHub destination", () => {
  assert.equal(actions({ demo: "#", github: "#" }).length, 0);
  const same = actions({ demo: project.links.github, github: project.links.github + "/" });
  assert.equal(same.length, 1);
  assert.match(same[0][2], /GitHub/);
});
