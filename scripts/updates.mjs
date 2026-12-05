import { stat } from "node:fs/promises";
import path from "node:path";

const escape = (value) => String(value).replace(/[&<>"'{]/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "{": "&#123;" })[char],
);
const text = (value) => typeof value === "string" ? value.trim() : "";
const paragraphs = (value) => text(value).split(/\n\s*\n/)
  .map((paragraph) => `<p>${escape(paragraph).replace(/\r?\n/g, "<br>")}</p>`).join("");

function validDate(value, name) {
  if (!value) return "";
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      !Number.isFinite(Date.parse(`${value}T12:00:00Z`)) ||
      new Date(`${value}T12:00:00Z`).toISOString().slice(0, 10) !== value) {
    throw new Error(`${name}: choose a valid date (YYYY-MM-DD)`);
  }
  return value;
}

function safeLink(value, name) {
  const url = text(value);
  if (!url) return "";
  if (/^\/(?!\/)/.test(url) && !/[\\\s\u0000-\u001f]/.test(url)) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" && !parsed.username && !parsed.password) return parsed.href;
  } catch { /* Report the field below. */ }
  throw new Error(`${name}: use an https:// link or a site path such as /contact/`);
}

async function prepare(item, name, root, event = false) {
  if (!item || typeof item !== "object" || Array.isArray(item))
    throw new Error(`${name}: expected an object`);
  if (item.enabled !== true) return null; // Unpublished drafts never reach public HTML.
  if (!text(item.message)) throw new Error(`${name}: add a message before publishing`);
  if (event && !text(item.title)) throw new Error(`${name}: add a title before publishing`);
  if (event && !["news", "event"].includes(item.type))
    throw new Error(`${name}: choose News or Event`);
  const showFrom = validDate(item.showFrom, `${name} display from`);
  const eventDate = event ? validDate(item.eventDate, `${name} event date`) : "";
  if (item.type === "event" && !eventDate) throw new Error(`${name}: an event needs its date`);
  const expiresOn = validDate(item.expiresOn, `${name} last display date`) ||
    (item.type === "event" ? eventDate : "");
  if (showFrom && expiresOn && expiresOn < showFrom)
    throw new Error(`${name}: last display date must be on or after display from`);
  const linkUrl = safeLink(item.linkUrl, `${name} link`);
  if (linkUrl && !text(item.linkLabel)) throw new Error(`${name}: add link text`);
  if (!linkUrl && text(item.linkLabel)) throw new Error(`${name}: add the link address or clear its text`);
  const image = event ? text(item.image) : "";
  if (image) {
    if (!/^\/(?:uploads|assets)\/[\w/ .%()-]+\.(?:webp|png|jpe?g|gif|avif)$/i.test(image) ||
        image.split("/").includes(".."))
      throw new Error(`${name}: choose a photo from the media library`);
    if (!text(item.imageAlt)) throw new Error(`${name}: describe the photo for screen readers`);
    await stat(path.join(root, "public", image));
  }
  if (item.order != null && item.order !== "" && !Number.isFinite(item.order))
    throw new Error(`${name}: display order must be a number`);
  return { ...item, showFrom, expiresOn, eventDate, linkUrl, image };
}

const dateAttributes = (item) => `data-salon-update data-show-from="${escape(item.showFrom)}" data-expires-on="${escape(item.expiresOn)}" hidden`;
const link = (item) => item.linkUrl
  ? `<a class="text-link update-link" href="${escape(item.linkUrl)}">${escape(item.linkLabel)}</a>` : "";

export async function renderUpdates(data, root) {
  if (!data || !Array.isArray(data.items)) throw new Error("Updates: expected an items list");
  const announcement = await prepare(data.announcement, "Announcement", root);
  const items = (await Promise.all(data.items.map((item, index) =>
    prepare(item, `News & events item ${index + 1}`, root, true),
  ))).filter(Boolean).sort((a, b) => (a.order || 0) - (b.order || 0));
  const cards = items.map((item) => {
    const date = item.type === "event" ? `<p class="update-date"><time datetime="${item.eventDate}">${new Intl.DateTimeFormat("en-GB", {
      dateStyle: "long", timeZone: "Europe/London",
    }).format(new Date(`${item.eventDate}T12:00:00Z`))}</time></p>` : "";
    const photo = item.image ? `<img class="update-photo" src="${escape(item.image)}" alt="${escape(item.imageAlt)}" loading="lazy" width="900" height="600">` : "";
    return `<article class="update-item" ${dateAttributes(item)}>${photo}<p class="eyebrow">${item.type === "event" ? "Event" : "Salon news"}</p><h3>${escape(item.title)}</h3>${date}<div class="update-message">${paragraphs(item.message)}</div>${link(item)}</article>`;
  }).join("\n");
  return {
    announcement: announcement ? `<aside class="salon-announcement" aria-label="Salon announcement" ${dateAttributes(announcement)}><div class="container"><p class="announcement-title">${escape(text(announcement.title) || "A note from Violette")}</p><div class="update-message">${paragraphs(announcement.message)}</div>${link(announcement)}</div></aside>` : "",
    newsSection: cards ? `<section class="section container news-section" aria-labelledby="news-heading" data-news-section hidden><div class="section-intro"><p class="eyebrow">From the salon</p><h2 id="news-heading">News &amp; events</h2></div><div class="news-grid">${cards}</div></section>` : "",
  };
}
