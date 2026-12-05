import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { londonDate, visibleOn } from "../public/assets/update-dates.js";
import { renderUpdates } from "./updates.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const news = (overrides = {}) => ({
  enabled: true, type: "news", title: "Salon news", message: "A message.", ...overrides,
});
const render = (items = [], announcement = { enabled: false }) =>
  renderUpdates({ items, announcement }, root);

test("UK display dates include BST and the exact local midnight boundary", () => {
  assert.equal(londonDate(new Date("2027-06-01T22:59:59Z")), "2027-06-01");
  assert.equal(londonDate(new Date("2027-06-01T23:00:00Z")), "2027-06-02");
  assert.equal(londonDate(new Date("2026-12-31T23:59:59Z")), "2026-12-31");
  assert.equal(londonDate(new Date("2027-01-01T00:00:00Z")), "2027-01-01");
});

test("display windows include both dates and expire without rebuilding", () => {
  const window = { showFrom: "2026-12-04", expiresOn: "2026-12-06" };
  assert.equal(visibleOn(window, "2026-12-03"), false);
  assert.equal(visibleOn(window, "2026-12-04"), true);
  assert.equal(visibleOn(window, "2026-12-06"), true);
  assert.equal(visibleOn(window, "2026-12-07"), false);
  assert.equal(visibleOn({}, "2026-12-07"), true);
});

test("empty sections and unpublished drafts produce no public content", async () => {
  assert.deepEqual(await render(), { announcement: "", newsSection: "" });
  const result = await render([news({ enabled: false, message: "PRIVATE DRAFT" })], {
    enabled: false, message: "PRIVATE ANNOUNCEMENT", linkUrl: "javascript:alert(1)",
  });
  assert.deepEqual(result, { announcement: "", newsSection: "" });
  assert.equal((await render([{ title: "Incomplete draft" }])).newsSection, "");
});

test("events show a readable date and default to expiring after their event day", async () => {
  const result = await render([news({ type: "event", eventDate: "2026-12-12" })]);
  assert.match(result.newsSection, /<time datetime="2026-12-12">12 December 2026<\/time>/);
  assert.match(result.newsSection, /data-expires-on="2026-12-12" hidden/);
  const extended = await render([news({ type: "event", eventDate: "2026-12-12", expiresOn: "2026-12-14" })]);
  assert.match(extended.newsSection, /data-expires-on="2026-12-14"/);
});

test("published future content starts hidden; order is stable", async () => {
  const { newsSection } = await render([
    news({ title: "Second", order: 2 }), news({ title: "First", order: 1, showFrom: "2027-04-01" }),
    news({ title: "Third", order: 2 }),
  ]);
  assert(newsSection.indexOf("First") < newsSection.indexOf("Second"));
  assert(newsSection.indexOf("Second") < newsSection.indexOf("Third"));
  assert.match(newsSection, /data-news-section hidden/);
  assert.equal((newsSection.match(/data-salon-update[^>]* hidden/g) || []).length, 3);
  assert.match(newsSection, /data-show-from="2027-04-01"/);
});

test("messages, titles, photo descriptions and template-like text are escaped", async () => {
  const { newsSection, announcement } = await render([news({
    title: '<script>alert("x")</script>', message: "One & two\nline\n\n{{site.email}}",
    image: "/assets/emblem.webp", imageAlt: 'A "dog" <portrait>',
    linkUrl: "https://example.com/?a=1&b=2", linkLabel: "Read & book",
  })], { enabled: true, message: '<img src=x onerror="alert(1)">' });
  assert(!newsSection.includes("<script>"));
  assert.match(newsSection, /&lt;script&gt;/);
  assert.match(newsSection, /One &amp; two<br>line/);
  assert(!newsSection.includes("{{"));
  assert.match(newsSection, /alt="A &quot;dog&quot; &lt;portrait&gt;"/);
  assert.match(newsSection, /href="https:\/\/example.com\/\?a=1&amp;b=2"/);
  assert(!announcement.includes("<img"));
  assert.match(announcement, /A note from Violette/);
});

test("invalid dates, reversed ranges and incomplete published events fail clearly", async () => {
  for (const date of ["2026-02-30", "2026-13-01", "04/12/2026", "2026-12-04T09:00:00Z"]) {
    await assert.rejects(render([news({ showFrom: date })]), /valid date/);
  }
  await assert.rejects(render([news({ showFrom: "2026-12-06", expiresOn: "2026-12-04" })]), /on or after/);
  await assert.rejects(render([news({ type: "event" })]), /event needs its date/);
  await assert.rejects(render([news({ message: " " })]), /add a message/);
  await assert.rejects(render([news({ order: "1" })]), /must be a number/);
});

test("unsafe links and image paths are rejected before publishing", async () => {
  for (const linkUrl of ["javascript:alert(1)", "data:text/html,x", "//evil.example", "/\\evil.example", "https://name:password@example.com/"]) {
    await assert.rejects(render([news({ linkUrl, linkLabel: "More" })]), /use an https/);
  }
  await assert.rejects(render([news({ linkUrl: "/contact/" })]), /add link text/);
  await assert.rejects(render([news({ image: "/assets/../../secret.png", imageAlt: "Photo" })]), /media library/);
  await assert.rejects(render([news({ image: "/assets/emblem.webp" })]), /screen readers/);
  await assert.rejects(render([news({ image: "/uploads/missing.jpg", imageAlt: "Photo" })]), /ENOENT/);
  assert.match((await render([news({ linkUrl: "/contact/", linkLabel: "Enquire" })])).newsSection, /href="\/contact\/"/);
});
