import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../dist/", import.meta.url));
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const groups = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? filesIn(path.join(directory, entry.name))
        : [path.join(directory, entry.name)],
    ),
  );
  return groups.flat();
}
const files = await filesIn(root);
const pages = files.filter((file) => file.endsWith(".html"));
assert.equal(pages.length, 6, "Build the site first: expected six HTML pages");
let checkedLinks = 0;
for (const page of pages) {
  const html = await readFile(page, "utf8");
  const label = path.relative(root, page);
  assert(!/\{\{/.test(html), `${label}: unresolved template token`);
  assert.match(html, /<html lang="en-GB">/, `${label}: missing page language`);
  assert.equal(
    (html.match(/<h1\b/g) || []).length,
    1,
    `${label}: expected one main heading`,
  );
  assert.match(
    html,
    /<meta name="viewport"/,
    `${label}: missing responsive viewport`,
  );
  assert.match(html, /<title>[^<]+<\/title>/, `${label}: missing title`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(
    new Set(ids).size,
    ids.length,
    `${label}: duplicate element IDs`,
  );
  for (const match of html.matchAll(/\b(?:href|src|action)="([^"]+)"/g)) {
    const url = match[1].replaceAll("&amp;", "&");
    if (/^(?:https?:|tel:|mailto:|data:)/.test(url)) continue;
    if (url.startsWith("#")) {
      assert(ids.includes(url.slice(1)), `${label}: missing anchor ${url}`);
      continue;
    }
    assert(url.startsWith("/"), `${label}: use root-relative URLs: ${url}`);
    let target = path.join(root, url.split(/[?#]/)[0]);
    if ((await stat(target)).isDirectory())
      target = path.join(target, "index.html");
    await stat(target);
    checkedLinks++;
  }
  for (const match of html.matchAll(/<label\b[^>]*\bfor="([^"]+)"/g)) {
    assert(ids.includes(match[1]), `${label}: label has no input ${match[1]}`);
  }
  for (const match of html.matchAll(/<img\b[^>]+>/g))
    assert.match(
      match[0],
      /\balt="[^"]*"/,
      `${label}: image without alternative text`,
    );
}
const contact = await readFile(path.join(root, "contact/index.html"), "utf8");
assert.match(
  contact,
  /<form\b[^>]*method="POST"[^>]*action="\/thank-you\/"[^>]*data-netlify="true"[^>]*netlify-honeypot="bot-field"/,
);
assert.match(contact, /<input\b[^>]*type="hidden"[^>]*name="form-name"[^>]*value="contact"\s*\/?>/);
for (const name of ["name", "email", "message"])
  assert.match(
    contact,
    new RegExp(`<(?:input|textarea)[^>]*name="${name}"[^>]*required`),
    `Contact: ${name} must be required`,
  );
assert.match(contact, /<input[^>]*name="email"[^>]*type="email"/);
assert.match(contact, /name="bot-field"/);
const css = await readFile(path.join(root, "assets/styles.css"), "utf8");
for (const [, resource] of css.matchAll(/url\(['"]?(\/[^)'"\s]+)['"]?\)/g)) {
  await stat(path.join(root, resource));
  checkedLinks++;
}
console.log(
  `Passed: ${pages.length} pages, ${checkedLinks} local links/assets, unique IDs, headings, labels, and Netlify form structure.`,
);
