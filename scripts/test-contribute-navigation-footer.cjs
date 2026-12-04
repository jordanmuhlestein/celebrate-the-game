/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
function read(rel) { return readFileSync(path.resolve(__dirname, "..", rel), "utf8"); }

test("desktop/mobile nav promotes Contribute, removing Feedback from main navigation", () => {
  const nav = read("components/Navbar.tsx");
  assert.match(nav, /href: "\/contribute", label: "Contribute"/);
  assert.doesNotMatch(nav, /href: "\/feedback", label: "Feedback"/);
  assert.match(nav, /isMenuOpen/);
  assert.match(nav, /aria-current=/);
});

test("footer provides Feedback preserving page context and keeps both contribution routes available", () => {
  const footer = read("components/SiteFooter.tsx");
  const layout = read("app/layout.tsx");
  const feedback = read("app/feedback/page.tsx");
  assert.match(layout, /<SiteFooter \/>/);
  assert.doesNotMatch(layout, /<FeedbackButton \/>/);
  assert.match(footer, /aria-label="Footer navigation"/);
  assert.match(footer, /usePathname\(\)/);
  assert.match(footer, /encodeURIComponent\(pathname \|\| "\/"\)/);
  assert.match(footer, /href=\{feedbackUrl\}>Feedback/);
  assert.match(footer, /href="\/contribute">Contribute/);
  assert.match(feedback, /\.from\("feedback"\)/);
  assert.match(feedback, /searchParams\.get\("page"\)/);
});

test("Contribute includes shared-mission copy without soliciting donations or enabling photos", () => {
  const page = read("app/contribute/page.tsx");
  const form = read("app/contribute/ContributionPreviewForm.tsx");
  assert.match(page, /Every fan has something to contribute/);
  assert.match(page, /help build a movement/);
  assert.match(page, /Celebrate generously\. Tell the truth\. Respect everyone\./);
  assert.doesNotMatch(page, /Make a Donation|Donate Now|tax.deductible/i);
  assert.match(form, /Photo contributions will open in a later phase/);
  assert.doesNotMatch(form, /type="file"/);
});
