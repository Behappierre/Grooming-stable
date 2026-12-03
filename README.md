# The Grooming Stable

A small, maintainable static website recreating the original Airo preview's **four-page layout**: Home, Services, About and Contact. There is no framework, database, CMS, runtime dependency or package installation step. Node.js 22 or newer builds ordinary HTML files.

## Run locally

```sh
npm run dev
```

Open **http://127.0.0.1:4173**. After editing a source file, run `npm run build` and refresh your browser. The preview server keeps running. Stop it with Ctrl+C.

```sh
npm run build  # generate dist/
npm run check  # validate pages, internal links/assets, labels and form structure
```

`dist/` is generated and ignored by Git. Edit the source files below, then rebuild. No `npm install` is required.

## Where to make changes

| Change                                         | File                                                                 |
| ---------------------------------------------- | -------------------------------------------------------------------- |
| Phone, address, opening hours, logo and photos | `src/data/site.json`                                                 |
| Service names, prices, inclusions and extras   | `src/data/services.json`                                             |
| Text or sections on a page                     | `src/pages/home.html`, `services.html`, `about.html`, `contact.html` |
| Header, navigation and footer                  | `src/layout.html` (navigation labels are in `scripts/build.mjs`)     |
| Colours, spacing, fonts and responsive layouts | `public/assets/styles.css` (shared colours at the top)               |
| Mobile menu behaviour and local form guard     | `public/assets/site.js`                                              |
| Build and local preview                        | `scripts/build.mjs`, `scripts/serve.mjs`                             |

The build uses simple `{{named.tokens}}` to insert shared content. Unknown tokens fail the build. Prices and extras on both Home and Services come from the same JSON file, which also supplies the enquiry form's service options.

## Images and fonts

The original transparent spaniel emblem was extracted from the HTML at the user-supplied `https://thegroomingstable.netlify.app/`. The first preview remains the layout reference; the supplied Netlify page has a different single-page design.

Add images to `public/assets/`, then set root-relative paths in `src/data/site.json`, for example:

```json
"images": {
  "logo": "/assets/emblem.webp",
  "hero": "/assets/salon-wide.jpg",
  "salon": "/assets/salon.jpg",
  "booking": "/assets/happy-dog.jpg",
  "founder": "/assets/violette.jpg"
}
```

Empty photo paths display a `Your photo here` placeholder. An empty hero path uses the muted gradient seen in the preview. The original logo's typography is recreated using live text beside the recovered emblem. Exact original Airo CSS, original photos and mobile screenshots were unavailable, so the styling and responsive layout are a reconstruction rather than a source-code copy.

Cormorant Garamond and Lato are served locally. Their SIL Open Font Licences are in `public/assets/fonts/`. Font sources: [Google Fonts Cormorant Garamond](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond) and [Google Fonts Lato](https://github.com/google/fonts/tree/main/ofl/lato).

## Netlify deployment — when the site is provided

The repository is ready, but has not been deployed by this project. Connect the requested Netlify site to this repository:

| Setting           | Value                            |
| ----------------- | -------------------------------- |
| Production branch | `main`                           |
| Build command     | `npm run build && npm run check` |
| Publish directory | `dist`                           |
| Node version      | `22`                             |

These settings are in `netlify.toml`. Real directories serve `/services/`, `/about/`, `/contact/` and `/thank-you/`, including direct visits and refreshes. No SPA fallback is needed. `404.html` provides the error page.

### Contact form

The Contact page includes a static Netlify Forms definition, browser validation, a spam honeypot and a custom thank-you page. No mail service credentials are stored in the repository.

1. Enable **form detection** on the selected Netlify site before deployment.
2. Deploy and confirm Netlify lists the `contact` form.
3. Set up the desired submission notification recipient in Netlify.
4. Send one genuine test enquiry and verify it arrives before launch.

See [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/). The local server intentionally rejects POST requests, and the local browser script explicitly says that no enquiry was sent. Static hosting alone does not process enquiries. Opening the thank-you page directly does not confirm a submission.

Booking links open the enquiry form, matching the first preview. No calendar, payment or automatic appointment confirmation is implied.

## Content to review before launch

- Supply salon, dog and founder photos if wanted.
- Confirm the service prices, opening hours, founder biography and location wording copied from the preview. Its footer also says “The Vernon Arms, Sudbury, Staffordshire”; this is retained in `footerLocation` for review.
- Confirm form receipt and notification delivery on the chosen Netlify site.
- Visually review desktop and mobile pages. The initial reference was viewed in Chrome, but browser automation later stopped, so the recreated pages still need a visual browser comparison.

## Validation

`npm run check` checks the generated output for unresolved tokens, missing internal destinations and assets, duplicate IDs, one main heading per page, linked labels, image alternatives and the Netlify form contract. It does not assert pixel fidelity or delivery through a deployed form.

Initial local verification also covered HTTP routes and assets, direct page visits, 404 responses, rejected local POSTs, path traversal protection, and the client script's mobile-menu state transitions and local form guard. A live Netlify form submission remains to be tested after deployment.
