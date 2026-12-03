// Search metadata is generated at build time, alongside the visible HTML.
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
export function seoHead(site, page, preview) {
  const url = new URL(page.route ? `/${page.route}/` : "/", site.url).href;
  const image = new URL(
    site.images.hero,
    preview ? process.env.DEPLOY_PRIME_URL || site.url : site.url,
  ).href;
  const noindex = preview || ["404", "thank-you"].includes(page.key);
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    telephone: site.phone.replace(/^0/, "+44"),
    email: site.email,
    description:
      "Personal dog grooming at Sudbury Courtyard, near Ashbourne, Derbyshire. Full grooms, bath and tidy, bath and brush, and puppy introductions.",
    address: { "@type": "PostalAddress", ...site.structuredAddress },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", ...site.structuredHours },
    ],
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      ...(page.route
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: {
                services: "Services & prices",
                about: "About Violette",
                contact: "Contact",
                "thank-you": "Thank you",
                404: "Page not found",
              }[page.key],
              item: url,
            },
          ]
        : []),
    ],
  };
  const json = (value) => JSON.stringify(value).replace(/</g, "\\u003c");
  return `<link rel="canonical" href="${escape(url)}">
    <meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="en_GB">
    <meta property="og:site_name" content="${escape(site.name)}">
    <meta property="og:title" content="${escape(page.title)}">
    <meta property="og:description" content="${escape(page.description)}">
    <meta property="og:url" content="${escape(url)}">
    <meta property="og:image" content="${escape(image)}">
    <meta property="og:image:alt" content="Illustrative white-and-brown working Cocker Spaniel portrait">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${json(business)}</script>
    <script type="application/ld+json">${json(breadcrumb)}</script>`;
}

export function sitemap(site, pages) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .filter((page) => !["404", "thank-you"].includes(page.key))
    .map(
      (page) =>
        `  <url><loc>${escape(new URL(page.route ? `/${page.route}/` : "/", site.url).href)}</loc></url>`,
    )
    .join("\n")}\n</urlset>\n`;
}
