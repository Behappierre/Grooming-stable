# The Grooming Stable

A restrained website for a dog grooming salon in Sudbury Courtyard, near Ashbourne. The original sage and cream palette, Cormorant Garamond headings, Lato body text and spaniel emblem form a quiet, personal design. Home, Services, About and Contact remain ordinary static pages.

The revised preview responds to Violette's feedback: lighter typography, understated wording, no moving strip, no promotional closing banner, and no lime/coral accents, stickers or rotating cards. A white-and-brown working Cocker Spaniel replaces the tan dog, on a soft neutral background.

**No framework. No runtime dependencies. No database. No installation step.** Node.js 22+ builds readable HTML from a shared layout, page files and three content files.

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

The owner can manage **news, events and a salon announcement** through Pages CMS after the one-time account connection. Open **https://grooming-stable.co.uk/admin/** for the editor. See [OWNER-GUIDE.md](OWNER-GUIDE.md) for setup, everyday editing and date behaviour. The CMS edits `src/data/updates.json` using `.pages.yml`; saves trigger the existing Netlify build. No CMS credentials are stored in the site. Account connection and editor access must be completed separately.

Announcements appear on the four public pages; news and events appear on the homepage. Both start empty/off. Unpublished drafts are excluded from public HTML. Enabled items are initially hidden and revealed by a small module only during their UK-date window, including expiry in open tabs. JavaScript is required for these optional sections; the rest of the website still works without it. Scheduling is a display control, not an embargo: enabled future entries are present in the HTML.

Non-production builds include `/updates-preview/` with clearly labelled example content for checking the layout. That page is excluded from the sitemap, marked noindex, and never generated in production. It does not change the owner's content file.

| Change                                                          | File                       |
| --------------------------------------------------------------- | -------------------------- |
| Phone, email, address, hours, domain and image paths            | `src/data/site.json`       |
| News, events and the salon announcement (or use the editor)    | `src/data/updates.json`    |
| Owner editor fields and upload location                       | `.pages.yml`              |
| Prices, services, inclusions and the shared extras introduction | `src/data/services.json`   |
| Page copy or sections                                           | `src/pages/`               |
| Shared header and footer                                        | `src/layout.html`          |
| Colours, fonts, spacing and responsive layout                   | `public/assets/styles.css` |
| Mobile menu and local preview guard                             | `public/assets/site.js`    |
| Page titles, descriptions and navigation labels                 | `scripts/build.mjs`        |
| Canonical URLs, social tags, business schema and sitemap        | `scripts/seo.mjs`          |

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

The Contact page uses Netlify Forms with native validation, a spam honeypot and a thank-you page. The `contact` form is registered on the existing Netlify project. Email notifications are configured for `info@grooming-stable.co.uk`, and that recipient has been confirmed through Netlify's confirmation email. The custom notification subject is `New enquiry - The Grooming Stable`; replying to a notification uses the visitor's submitted email address.

On 3 December 2026, one clearly labelled website functionality test was submitted through the hosted preview. The browser reached the thank-you page, the submitted fields were verified in Netlify, and the owner confirmed that the email notification arrived in the business inbox. The test did not request an appointment.

Public email links and structured business data use the `email` field in `site.json`. The notification destination is a separate Netlify setting under Forms > Submission notifications: update and confirm it there too if the business email changes. No notification credentials are stored in the repository.

Booking links start an enquiry. Violette personally confirms the appointment; no live calendar, payments or automatic appointment confirmation is implied. Local previews block submission and explicitly state that no message was sent. No email API key is required. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/).

## Artwork and accessibility

The recovered spaniel emblem is `public/assets/emblem.webp`. The original source was the user-supplied `https://thegroomingstable.netlify.app/`.

The family dog photograph is `public/assets/our-dogs-picnic-photography.webp`, supplied by the owner and credited to Picnic Photography. It appears beside the homepage's care section. The full photograph, including the photographer's watermark, is retained; responsive sizing preserves its proportions. Replace the `dogs` image path in `site.json` to change it later.

The hero portrait is `public/assets/working-cocker.webp` (1024 × 1536, about 86 KB). It is illustrative artwork generated with the built-in image-generation tool, not a real customer dog or a grooming result. The footer and alternative text make that distinction. Replace its path in `site.json` to use genuine photography later. No fabricated founder portrait is used.

Edit prompt: “Replace the tan show-type cocker with a photorealistic white-and-brown working English Cocker Spaniel: compact athletic field-bred proportions, lean natural body, shorter practical coat with modest feathering, brown ears and head with a narrow white blaze, and brown patching on a predominantly white body. Friendly attentive eyes, gentle closed-mouth expression, seated facing camera with head slightly tilted and all ears and paws in frame. Replace the lime backdrop with warm stone/ivory, understated shadow and soft window light. Keep a vertical portrait. No saturated colours, props, text, people or watermark. Illustrative imagery, not a real salon client.”

Cormorant Garamond and Lato are served locally; their SIL Open Font Licences are under `public/assets/fonts/`. The hero image has dimensions and a high fetch priority; other images load lazily. Navigation works without JavaScript. The menu supports Escape and keyboard focus. FAQs use native `<details>`. There is no decorative animation; subtle hover transitions respect reduced-motion settings.

## Validation

`npm run check` verifies generated pages, links/assets, one main heading per page, IDs, labels, image alternatives, form structure, canonical URLs, parseable structured data, sitemap contents and context-specific indexing rules. Both production and preview builds should pass. It does not claim Google Rich Results eligibility, a search ranking or live email delivery.

`npm test` checks UK-date scheduling (including BST), draft exclusion, content escaping, unsafe links, date validation and rendering of an event with a photo.
