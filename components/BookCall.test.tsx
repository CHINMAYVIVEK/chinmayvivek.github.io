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
    </>,
  );
  const triggers = [
    ...html.matchAll(
      /<button\b([^>]*\bdata-cal-link="[^"]+"[^>]*)>Book a call/g,
    ),
  ];

  assert.equal(
    triggers.length,
    3,
    "expected desktop nav, mobile nav, and hero triggers",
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

test("the contact section has a named region for the inline booking calendar", () => {
  const html = renderToStaticMarkup(<Contact />);

  assert.match(html, /<section\b[^>]*aria-label="Book a call"/);
});
