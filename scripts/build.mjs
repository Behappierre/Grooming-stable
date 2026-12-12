import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { seoHead, sitemap } from "./seo.mjs";
import { renderUpdates } from "./updates.mjs";
import { exampleUpdates } from "./updates-preview.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
const read = (relative) => readFile(path.join(root, relative), "utf8");
const site = JSON.parse(await read("src/data/site.json"));
const services = JSON.parse(await read("src/data/services.json"));
const updates = await renderUpdates(JSON.parse(await read("src/data/updates.json")), root);
const price = Object.fromEntries(
  services.grooms.map((groom) => [groom.id, groom.price]),
);
const layout = await read("src/layout.html");
const preview = process.env.CONTEXT !== "production";
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );

// Small inline icons keep the site free of icon libraries and external requests.
const paths = {
  check: '<path d="m5 12 4 4L19 6"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  sparkle:
    '<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z"/>',
  scissors:
    '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.1 8.1 12 12M8.1 15.9 20 4"/>',
  comb: '<path d="M4 6h16v5H4zM5 11v7m3-7v7m4-7v7m4-7v7m3-7v7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="m6 3 4 4-2 3a15 15 0 0 0 6 6l3-2 4 4-2 3C10 21 3 14 3 5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.9-5A9 9 0 1 1 21 11Z"/>',
};
const icons = Object.fromEntries(
  Object.entries(paths).map(([name, value]) => [
    name,
    `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${value}</svg>`,
  ]),
);
function enquiryLink(service) {
  return `<a class="card-link" href="/contact/?service=${encodeURIComponent(service.name)}#enquiry">Enquire about ${escape(service.name)}</a>`;
}

function groomCards(detailed) {
  const cards = services.grooms.map((groom) => {
    const inclusions = detailed
      ? `<ul>${groom.includes.map((item) => `<li>${icons.check}<span>${escape(item)}</span></li>`).join("")}</ul>`
      : "";
    return `<article class="groom-card">
      <h3>${escape(groom.name)}</h3>
      <p class="price">From <strong>£${escape(groom.price)}</strong></p>
      <p>${escape(groom.description)}</p>
      ${inclusions}
      ${enquiryLink(groom)}
    </article>`;
  });
  return `<div class="groom-grid">${cards.join("")}</div>`;
}

const extraCards = `<div class="extras-grid">${services.extras.map((extra) =>
  `<article class="extra-card">
    ${icons[extra.icon]}
    <h3>${escape(extra.name)}</h3>
    <p>${escape(extra.description)}</p>
    ${enquiryLink(extra)}
  </article>`
).join("")}</div>`;
const imageAlts = {
  salon: "The Grooming Stable salon",
  booking: "A dog at The Grooming Stable",
  founder: "Violette, Lead Groomer and Founder",
};
const images = Object.fromEntries(
  Object.entries(imageAlts).map(([key, alt]) => [
    key,
    site.images[key]
      ? `<img class="content-photo" src="${escape(site.images[key])}" alt="${escape(alt)}" width="600" height="500" loading="lazy">`
      : `<div class="founder-art"><img src="${escape(site.images.logo)}" width="440" height="444" alt="The Grooming Stable spaniel emblem" loading="lazy"><p>The Grooming Stable</p><span>Sudbury Courtyard</span></div>`,
  ]),
);

const pages = [
  {
    key: "home",
    route: "",
    title: `Dog Grooming in Sudbury | ${site.name}`,
    description: `Personal dog grooming at Sudbury Courtyard, near Ashbourne. Full Groom from £${price.full}, Bath and Brush from £${price.brush}. Meet Violette and enquire today.`,
  },
  {
    key: "services",
    route: "services",
    title: `Dog Grooming Services & Prices in Sudbury | ${site.name}`,
    description: `Full Groom from £${price.full}, Bath & Tidy from £${price.tidy}, Bath and Brush from £${price.brush}. Explore personal dog grooming at Sudbury Courtyard, Derbyshire.`,
  },
  {
    key: "about",
    route: "about",
    title: `Meet Violette, Dog Groomer in Sudbury | ${site.name}`,
    description:
      "Meet Violette, Lead Groomer and Founder of The Grooming Stable, and discover our calm, caring approach.",
  },
  {
    key: "contact",
    route: "contact",
    title: `Book Dog Grooming in Sudbury | ${site.name}`,
    description: `Enquire about dog grooming at Sudbury Courtyard, near Ashbourne. ${site.openingHours}.`,
  },
  {
    key: "thank-you",
    route: "thank-you",
    title: `Thank You — ${site.name}`,
    description: "Thank you for your enquiry to The Grooming Stable.",
  },
  {
    key: "404",
    route: "404",
    title: `Page Not Found — ${site.name}`,
    description: "Find your way back to The Grooming Stable.",
  },
];

function resolve(token, values) {
  const value = token.split(".").reduce((object, key) => object?.[key], values);
  if (value === undefined) throw new Error(`Unknown template token: ${token}`);
  return value;
}
function render(template, values) {
  return template.replace(/\{\{([\w.]+)\}\}/g, (_, token) =>
    resolve(token, values),
  );
}

// Only the generated directory is removed; the editable sources stay untouched.
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(root, "public"), dist, { recursive: true });
for (const page of pages) {
  const navigation = [
    ["Home", "/", "home"],
    ["Services", "/services/", "services"],
    ["About", "/about/", "about"],
    ["Contact Us", "/contact/", "contact", "button button-small nav-cta"],
  ]
    .map(
      ([label, href, key, classes]) =>
        `<a href="${href}"${classes ? ` class="${classes}"` : ""}${key === page.key ? ' aria-current="page"' : ""}>${label}</a>`,
    )
    .join("\n        ");
  const escapedSite = JSON.parse(
    JSON.stringify(site, (_, value) =>
      typeof value === "string" ? escape(value) : value,
    ),
  );
  const values = {
    site: escapedSite,
    title: escape(page.title),
    description: escape(page.description),
    navigation,
    pageKey: page.key,
    seoHead: seoHead(site, page, preview),
    price,
    year: new Date().getFullYear(),
    groomCards: groomCards(page.key === "services"),
    directions: `https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(site.address)}`,
    extraCards,
    extrasIntroduction: escape(services.extrasIntroduction),
    image: images,
    icon: icons,
    serviceOptions: [...services.grooms, ...services.extras]
      .map((service) => `<option>${escape(service.name)}</option>`)
      .join(""),
    heroStyle: "",
    announcement: ["home", "services", "about", "contact"].includes(page.key) ? updates.announcement : "",
    newsSection: updates.newsSection,
  };
  values.content = render(await read(`src/pages/${page.key}.html`), values);
  const output =
    page.key === "404"
      ? path.join(dist, "404.html")
      : path.join(dist, page.route, "index.html");
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, render(layout, values));
  if (preview && page.key === "home") {
    const exampleValues = { ...values, ...await renderUpdates(exampleUpdates(), root) };
    exampleValues.title = "Owner-editable updates preview | The Grooming Stable";
    exampleValues.content = render(await read("src/pages/home.html"), exampleValues);
    const exampleDirectory = path.join(dist, "updates-preview");
    await mkdir(exampleDirectory, { recursive: true });
    await writeFile(path.join(exampleDirectory, "index.html"), render(layout, exampleValues));
  }
}
await writeFile(path.join(dist, "sitemap.xml"), sitemap(site, pages));
await writeFile(
  path.join(dist, "robots.txt"),
  `User-agent: *\n${preview ? "Disallow: /" : "Allow: /"}\nSitemap: ${site.url}/sitemap.xml\n`,
);
if (preview)
  await writeFile(
    path.join(dist, "_headers"),
    "/*\n  X-Robots-Tag: noindex, nofollow\n",
  );
console.log(`Built ${pages.length} pages in dist/.`);
