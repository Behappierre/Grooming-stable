# The Grooming Stable

A bold, playful website for a dog grooming salon in Sudbury Courtyard, near Ashbourne. Oversized typography, forest green, lime and coral sit alongside the original spaniel emblem. Home, Services, About and Contact remain ordinary static pages.

**No framework. No runtime dependencies. No database. No installation step.** Node.js 22+ builds readable HTML from a shared layout, page files and two content files.

## Run and check

```sh
npm run dev
```

Open http://127.0.0.1:4173. After editing, run `npm run build` and refresh. Stop the server with Ctrl+C.

```sh
npm run build
npm run check
```

`dist/` is generated and ignored. Edit the source, not the generated files. No `npm install` is needed.

## Everyday edits

| Change                                                   | File                       |
| -------------------------------------------------------- | -------------------------- |
| Phone, address, hours, domain and image paths            | `src/data/site.json`       |
| Prices, services, inclusions and extras                  | `src/data/services.json`   |
| Page copy or sections                                    | `src/pages/`               |
| Shared header and footer                                 | `src/layout.html`          |
| Colours, fonts, spacing and responsive layout            | `public/assets/styles.css` |
| Menu and animation controls                              | `public/assets/site.js`    |
| Page titles, descriptions and navigation labels          | `scripts/build.mjs`        |
| Canonical URLs, social tags, business schema and sitemap | `scripts/seo.mjs`          |

Visible prices, service cards, FAQ prices and page descriptions are generated from the same services data. The stable `id` fields keep prices connected even if you reorder the cards. Shared contact details, structured address and opening hours are in `site.json`; update both the readable and structured versions together.

The build inserts simple `{{named.tokens}}`; unknown tokens stop the build.

## GitHub → Netlify previews

Netlify project: **groomingstable**. GitHub repository: **Behappierre/Grooming-stable**. The live site is **https://grooming-stable.co.uk**.

1. Push a feature branch and open a pull request against `main`.
2. Netlify builds its Deploy Preview from that GitHub commit.
3. Check the preview URL attached to the pull request.
4. Merge when the design is approved. The production build then runs from `main`.

| Netlify setting   | Value                            |
| ----------------- | -------------------------------- |
| Build command     | `npm run build && npm run check` |
| Publish directory | `dist`                           |
| Node version      | `22`                             |

`.netlify/` contains ignored machine-local linking state. No credentials belong in Git.

## Search and indexing

The build supplies local page titles/descriptions, production canonical URLs, Open Graph metadata, LocalBusiness and breadcrumb JSON-LD, `sitemap.xml` and `robots.txt`. Structured facts use the address, telephone and hours supplied for the business. There are no invented ratings, reviews, awards or availability claims.

Only builds with `CONTEXT=production` make the four public pages indexable. Other builds generate `noindex` meta tags, an `X-Robots-Tag` header file and a disallowing robots file. Thank-you and error pages remain excluded. Netlify sets `CONTEXT` automatically. A local build is deliberately a preview.

Before launch, confirm the canonical domain in `site.json`, verify business details and register the production site with Search Console. Maintain the Google Business Profile with accurate details, genuine photos and reviews. No code or SEO score guarantees a first-place ranking. Guidance: [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business).

Sudbury Courtyard is in Derbyshire; the earlier preview's Staffordshire/Vernon Arms wording was replaced. Location reference: [Sudbury Estate](https://sudburyestate.com/the-courtyard-sudbury-estate.html).

## Enquiries

The Contact page uses Netlify Forms with native validation, a spam honeypot and a thank-you page. Form processing was enabled on the existing Netlify project during preview preparation. After the deploy, confirm `contact` appears in Netlify Forms and configure the desired notification recipient there. Receipt and email notification delivery still require an end-to-end test with an authorised real enquiry.

Booking links start an enquiry. Violette personally confirms the appointment; no live calendar, payments or automatic appointment confirmation is implied. Local previews block submission and explicitly state that no message was sent. No email API key is required. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/).

## Artwork and accessibility

The recovered spaniel emblem is `public/assets/emblem.webp`. The original source was the user-supplied `https://thegroomingstable.netlify.app/`.

The hero portrait is `public/assets/cocker-campaign.webp` (1024 × 1536, about 121 KB). It is illustrative campaign artwork generated with the built-in image-generation tool, not a real customer dog or a grooming result. The footer and alternative text make that distinction. Replace its path in `site.json` to use genuine photography later. No fabricated founder portrait is used.

Generation prompt: “Photorealistic studio editorial portrait of one charming golden English cocker spaniel, freshly groomed long ears, head slightly tilted, happy open mouth, natural anatomy. Sitting facing camera with chest and paws visible, whole head and ears in frame. Seamless chartreuse/lime background, subtle floor shadow, soft fashion lighting, crisp fur, vertical composition and room above the head. No text, logos, accessories, people, equipment or watermark. Illustrative campaign artwork, not a real salon client.”

Bricolage Grotesque, Cormorant Garamond and Lato are served locally; their SIL Open Font Licences are under `public/assets/fonts/`. The hero image has dimensions and a high fetch priority; other images load lazily. Navigation works without JavaScript. The menu supports Escape and keyboard focus. FAQs use native `<details>`. Decorative animation has a pause button and respects reduced-motion settings.

## Validation

`npm run check` verifies generated pages, links/assets, one main heading per page, IDs, labels, image alternatives, form structure, canonical URLs, parseable structured data, sitemap contents and context-specific indexing rules. Both production and preview builds should pass. It does not claim Google Rich Results eligibility, a search ranking or live email delivery.
