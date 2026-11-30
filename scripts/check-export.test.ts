import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const home = () => readFileSync("out/index.html", "utf8");

test("the portfolio stays on one page and every internal link has a real target", () => {
  const html = home();
  for (const id of [
    "hero",
    "about",
    "experience",
    "projects",
    "expertise",
    "research",
    "contact",
    "book",
    "all-projects",
  ])
    assert.ok(html.includes(`id="${id}"`), id);
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    if (/^https?:/.test(href)) continue;
    assert.ok(
      href.startsWith("#") && href.length > 1,
      `Not a fragment link: ${href}`,
    );
    assert.ok(
      html.includes(`id="${href.slice(1)}"`),
      `Missing target: ${href}`,
    );
  }
  for (const route of [
    "about",
    "expertise",
    "projects",
    "experience",
    "contact",
  ])
    assert.ok(
      !existsSync(`out/${route}/index.html`),
      `Unexpected page: /${route}/`,
    );
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.equal(
    (readFileSync("out/sitemap.xml", "utf8").match(/<loc>/g) ?? []).length,
    1,
  );
});

test("back to top is an initially hidden icon control rather than a footer link", () => {
  const html = home();
  const footer = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer);
  assert.doesNotMatch(footer, /href="#top"|Back to top/i);
  const controls = [
    ...html.matchAll(
      /<button\b([^>]*\baria-label="Back to top"[^>]*)>([\s\S]*?)<\/button>/g,
    ),
  ];
  assert.equal(controls.length, 1);
  assert.match(controls[0][1], /\bhidden(?:="")?(?=\s|$)/);
  assert.match(controls[0][2], /<svg\b[^>]*aria-hidden="true"/);
});

test("every project card has a distinct image included in the static export", () => {
  const cards = new Map(
    [
      ...home().matchAll(
        /<article\b[^>]*\bid="project-([^" ]+)"[^>]*>([\s\S]*?)<\/article>/g,
      ),
    ].map(([, slug, card]) => [slug, card]),
  );
  const sources = new Set<string>();
  for (const slug of [
    "sumeru",
    "sentinel-vision",
    "live-class",
    "llm-system",
    "ml-platform",
    "risk-assessment",
    "mobile-suite",
    "swift-school",
    "real-time-analytics-dashboard",
    "trading-platform",
    "crypto-trading-bot",
  ]) {
    const card = cards.get(slug);
    assert.ok(card, `${slug}: missing card`);
    const image = card.match(/<img\b[^>]*>/)?.[0];
    const src = image?.match(/\bsrc="(\/assets\/[^" ]+)"/)?.[1];
    assert.ok(src, `${slug}: missing local project image`);
    assert.match(image!, /\balt="[^"]+"/, `${slug}: image needs a description`);
    assert.ok(existsSync(`out${src}`), `${slug}: image not exported`);
    assert.ok(!sources.has(src), `${slug}: reuses ${src} from another card`);
    sources.add(src);
    if (slug === "sentinel-vision" || slug === "live-class") {
      assert.equal(src, `/assets/img/${slug}.webp`);
    }
  }
});

test("the hero uses a transparent portrait included in the export", () => {
  const hero = home().match(
    /<section\b[^>]*id="hero"[^>]*>[\s\S]*?<\/section>/,
  )?.[0];
  assert.ok(hero);
  assert.match(hero, /<img\b[^>]*src="\/assets\/img\/hero-cutout\.webp"/);
  const portrait = readFileSync("out/assets/img/hero-cutout.webp");
  assert.equal(portrait.toString("ascii", 8, 16), "WEBPVP8X");
  assert.ok(
    portrait[20] & 0x10,
    "the WebP must retain its transparency channel",
  );
});

test("the static page offers one theme toggle and defaults to the system palette", () => {
  const html = home();
  assert.equal(
    (html.match(/<button\b[^>]*aria-label="Switch color theme"/g) ?? []).length,
    1,
  );
  assert.doesNotMatch(html, /aria-label="Use system theme"/);
  assert.doesNotMatch(html, /<html\b[^>]*\bdata-theme=/);
  assert.match(html, /<meta name="color-scheme" content="light dark"/);

  const css = [
    ...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g),
  ]
    .map(([, href]) => readFileSync(`out${href}`, "utf8"))
    .join("\n");
  assert.match(css, /color-scheme:\s*light dark/);
  assert.match(css, /--color-bg:\s*light-dark\(/);
});

test("ambient motion has a labeled native pause control in the static export", () => {
  const input = home().match(
    /<label\b[^>]*>\s*(<input\b[^>]*>)\s*Pause ambient motion<\/label>/,
  )?.[1];
  assert.ok(input, "ambient motion needs a labeled pause control");
  assert.match(input, /\btype="checkbox"/);
  assert.doesNotMatch(input, /\bdisabled\b|\btabindex="-1"/i);
});

test("the hero contains all three project statistics and the About deep link", () => {
  const html = home();
  const hero = html.match(
    /<section\b[^>]*\bid="hero"[^>]*>[\s\S]*?<\/section>/,
  )?.[0];
  assert.ok(hero, "hero section missing");
  const stats = hero.match(
    /<dl\b[^>]*aria-label="Project experience"[^>]*>[\s\S]*?<\/dl>/,
  )?.[0];
  assert.ok(stats, "the stats must be present before animation runs");
  assert.deepEqual(
    [...stats.matchAll(/<dd>([^<]+)<\/dd>/g)].map(([, value]) => value),
    ["15+", "10+", "20+"],
  );
  for (const label of [
    "AI / ML projects",
    "Generative AI projects",
    "Enterprise &amp; cloud AI deployments",
  ]) {
    assert.ok(hero.includes(label), `${label} missing from hero`);
  }
  assert.ok(
    hero.includes('id="about"'),
    "#about should now point inside the hero",
  );
  assert.doesNotMatch(html, /<section\b[^>]*\bid="about"/);
});

test("portfolio content is visible without expanding a section or catalog", () => {
  const html = home();
  assert.doesNotMatch(
    html,
    /<details\b/,
    "no project or section should be behind a disclosure",
  );
  assert.doesNotMatch(
    html,
    /<(?:div|article)\b[^>]*class="[^\"]*project-grid-item[^\"]*"[^>]*\bhidden\b/,
    "every project should appear in the initial catalog",
  );
});

test("Trusted by logos have accessible names without visible captions", () => {
  const logos = home().match(
    /<ul\b[^>]*aria-label="Companies"[^>]*>([\s\S]*?)<\/ul>/,
  )?.[1];
  assert.ok(logos, "company logo list missing");
  assert.equal([...logos.matchAll(/<img\b[^>]*alt="[^"]+"/g)].length, 9);
  assert.equal(logos.replace(/<[^>]+>/g, "").trim(), "");
});

test("services and tools are visible in separately labelled homepage regions", () => {
  const html = home();
  const region = (id: string) =>
    html.match(
      new RegExp(`<section\\b[^>]*id="${id}"[^>]*>[\\s\\S]*?</section>`),
    )?.[0];
  const services = region("expertise");
  const stack = region("stack");
  assert.ok(services, "missing Services section");
  assert.ok(stack, "missing standalone Technical stack section");
  assert.ok(html.indexOf(services) < html.indexOf(stack));
  assert.match(services, /aria-labelledby="services-title"/);
  assert.match(stack, /aria-labelledby="stack-title"/);
  for (const tool of ["PyTorch", "Flutter", "Kubernetes", "PostgreSQL"]) {
    assert.match(stack, new RegExp(`>${tool}</li>`));
    assert.doesNotMatch(services, new RegExp(`>${tool}</li>`));
  }
});

test("service cards do not link to project entries", () => {
  const services = home().match(
    /<section\b[^>]*id="expertise"[^>]*>[\s\S]*?<\/section>/,
  )?.[0];
  assert.ok(services, "missing Services section");
  assert.doesNotMatch(services, /href="#project-/);
});

test("the removed career block leaves the client logos and Applied Lab in place", () => {
  const html = home();
  assert.ok(!html.includes("Professional experience"));
  assert.ok(html.includes('aria-label="Companies"'));
  assert.ok(html.includes('id="research"'));
});

test("Applied AI Lab presents its research tracks and methods without opening anything", () => {
  const lab = home().match(
    /<section\b[^>]*id="research"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(lab, "missing lab");
  const tracks = [...lab.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(tracks.length, 3);
  for (const [, track] of tracks) {
    assert.match(track, /<h4\b/);
    assert.match(track, /<ul\b[^>]*aria-label="Methods explored"/);
    assert.ok((track.match(/<li>/g) ?? []).length >= 2);
    assert.doesNotMatch(track, /<a\b|<button\b|\bhidden(?:="")?(?=\s|>)/);
  }
});

test("Sumeru is the only featured project and its card omits case study notes", () => {
  const html = home();
  const spotlight = html.match(
    /<section\b[^>]*id="project-case-studies"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(spotlight);
  assert.deepEqual(
    [...spotlight.matchAll(/<article\b[^>]*id="project-([^"]+)"/g)].map(
      (match) => match[1],
    ),
    ["sumeru"],
  );
  assert.doesNotMatch(spotlight, /The problem|Engineering approach|Outcome/);
  assert.equal(html.split('id="project-sumeru"').length, 2);
});

test("the project filter offers exactly All and the three broad categories", () => {
  const controls = home().match(
    /<div\b[^>]*aria-label="Filter projects by category"[^>]*>([\s\S]*?)<\/div>/,
  )?.[1];
  assert.ok(controls, "category chips missing");
  const chips = [
    ...controls.matchAll(
      /<button\b[^>]*aria-pressed="(true|false)"[^>]*>([^<]+)<\/button>/g,
    ),
  ];
  assert.deepEqual(
    chips.map(([, pressed, label]) => [pressed, label]),
    [
      ["true", "All"],
      ["false", "AI/ML"],
      ["false", "Enterprise"],
      ["false", "Fintech"],
    ],
  );
  assert.doesNotMatch(home(), /aria-label="Browse projects"/);
});

test("SentinelVision shows its overview without engineering or outcome notes", () => {
  const card = home().match(
    /<article\b[^>]*id="project-sentinel-vision"[^>]*>([\s\S]*?)<\/article>/,
  )?.[1];
  assert.ok(card);
  assert.ok(card.includes("Real-time person and object tracking"));
  assert.ok(card.includes("GitHub"));
  assert.ok(
    !/Engineering approach|Outcome/.test(card),
    "SentinelVision still shows detailed notes",
  );
});
