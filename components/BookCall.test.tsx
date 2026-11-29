import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Contact } from "./Contact";

import { Hero } from "./Hero";
import { Nav } from "./Nav";

test("each Book a call CTA targets the configured Cal.com popup", () => {
  const html = renderToStaticMarkup(
    <>
      <Nav />
      <Hero />
      <Contact />
    </>,
  );
  const triggers = [
    ...html.matchAll(
      /<button\b([^>]*\bdata-cal-link="[^"]+"[^>]*)>Book a call/g,
    ),
  ];

  assert.equal(
    triggers.length,
    4,
    "expected desktop nav, mobile nav, hero, and contact banner triggers",
  );
  for (const [, attributes] of triggers) {
    assert.ok(
      attributes.includes(
        `data-cal-link="${process.env.NEXT_PUBLIC_CALCOM_URL?.trim()}"`,
      ),
    );
    assert.ok(
      attributes.includes(
        `data-cal-namespace="${process.env.NEXT_PUBLIC_CALCOM_NAMESPACE?.trim()}"`,
      ),
    );
  }
});

test("the contact banner no longer renders a separate social list or inline calendar", () => {
  const html = renderToStaticMarkup(<Contact />);

  assert.ok(!html.includes("Find me online"));
  assert.ok(!/<section\b[^>]*aria-label="Book a call"/.test(html));
});
