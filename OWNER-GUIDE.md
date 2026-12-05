# Editing news, events and announcements

Once the editor is connected, open **https://grooming-stable.co.uk/admin/** and sign in to Pages CMS. Select **Behappierre / Grooming-stable**, branch **main**, then **News, events & announcements**. The editor opens forms; you do not need to edit code or use the Netlify dashboard.

## One-time connection (repository owner)

1. Open https://app.pagescms.org/ and sign in with the GitHub account that has write access to `Behappierre/Grooming-stable`.
2. Install the Pages CMS GitHub App for **only this repository**, then open the project. The committed `.pages.yml` supplies the editing forms and photo library.
3. Check an edit on the feature branch / Deploy Preview first. For everyday live updates after the feature is merged, choose **main**.
4. To give Violette her own sign-in, open **Collaborators** in Pages CMS and invite the email address she chooses. She can sign in with that address without a GitHub account. Do not share the repository owner's password.
5. Make a clearly labelled test edit with publishing off, confirm that the form retains the values, and check Netlify's resulting build. Then publish a real, approved message and confirm its text and dates on the live site.

Account sign-in, the GitHub App installation and collaborator invitations are separate from the website code. They are not completed just by deploying the site. The public `/admin/` address redirects to the hosted editor; it does not grant access to the content. No passwords, API keys or invitation addresses are stored in this repository.

For a visual demonstration, add `/updates-preview/` to a Deploy Preview address. It shows clearly labelled example notices without changing your saved content. This demonstration page is not generated on the production site.

## A short announcement

Use **Salon announcement** for holiday opening times, a temporary closure or a short message. Enter the message, optionally add a heading and link, turn **Show announcement** on and choose **Save**. It appears below the navigation on Home, Services, About and Contact. Turn it off and save to remove it.

If you leave the heading empty, it reads “A note from Violette”. A link needs both **Link text** (for example “Enquire about an appointment”) and **Link address** (for example `/contact/`). External links must start with `https://`.

## News and events

In **News & events**, add an item, enter a title and message, and choose **News** or **Event**. Events need an event date. You can add a photo and a short photo description, plus an optional link. Turn **Publish this item** on and save when ready.

Items appear in the homepage's **News & events** section. Lower **Display order** numbers appear first; items with the same number keep their list order. Turn publishing off to remove an item while keeping it in the editor, or delete it from the list. If no items are currently visible, the whole section disappears.

Photos are uploaded through the editor to `public/uploads/`. Use JPG, PNG, WebP, GIF or AVIF. Keep photos reasonably small (ideally below 1 MB), describe what they show, and only upload images you have permission to use. Images retain their proportions.

## Dates and publishing

- **Display from**: leave empty for immediate display after the new version publishes, or choose the first day it should appear.
- **Last display date**: the item remains visible for that whole day and hides the next day. Leave empty for no expiry. An Event with no last display date hides after its event date; set a later last display date if you want to keep it visible longer.
- All display dates use **Europe/London**, including British Summer Time, regardless of where a visitor is located. Last display date must be on or after display from.
- **Save** commits the changes and triggers the existing Netlify build. Allow time for the build to finish, then refresh the website. If the build fails, the previous version stays live; correct the field named in the build error and save again.
- Future and expired items are hidden by a small browser script, so dates take effect without a new build. An open page refreshes visibility within a minute and when the visitor returns to the tab. These sections stay hidden if JavaScript is disabled; the other pages, contact details and enquiry form still work.
- Unpublished items are excluded from the generated website. Enabled items scheduled for a future date are already in its HTML, so do not use scheduling to hold confidential or embargoed material.

No example announcement or invented event is published by default. Adding an item and switching it on is a deliberate publishing action.

References: [Pages CMS quick start](https://pagescms.org/docs/quick-start/), [collaborator access](https://pagescms.org/docs/guides/collaborators/), [Netlify Git publishing](https://docs.netlify.com/build/git-workflows/overview/).
