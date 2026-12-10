# Mreva Media Website

Official website for **Mreva Media**, the photography, videography and drone
business of **Mreva Holdings (Pty) Ltd**, based in Mandeni, KwaZulu-Natal.

Plain HTML, CSS and JavaScript. No frameworks, no build step. Just open
`index.html` with Live Server and it runs.

---

## How to change things

Almost everything you'll want to edit lives in **three places**.

### 1. Business details → `js/site.js`

The `SITE` object at the top of `js/site.js` holds the company name, registration
number, phone numbers, email, WhatsApp number, social links, navigation and
footer links.

The header and footer on **every page** are built from this object, so changing
a phone number here changes it on all 13 pages at once.

```js
const SITE = {
  legalName:    'Mreva Holdings (Pty) Ltd',
  regNumber:    '2022/789204/07',
  phonePrimary: '079 048 1198',
  email:        'mrevasimiso17@gmail.com',
  ...
};
```

You can also drop a value into any page's text using a data attribute:

```html
<strong data-site="regNumber"></strong>
```

### 2. Colours, fonts and spacing → top of `css/style.css`

Everything visual comes from the `:root` block at the top of the stylesheet.

```css
--bg:    #0F0F10;   /* page background */
--gold:  #D4A33C;   /* the logo gold, the only accent colour on the site */
--chrome:#C9CBD1;   /* the logo's silver */
```

Change `--gold` and the entire site re-themes. The palette is deliberately
small: charcoal, one gold, one chrome, and neutral text. Nothing else.

### 3. Photography in `js/photos.js`

- Put web-ready images in the relevant category under `assets/photos/`.
- Add or edit the filename and image description in `PHOTO_COLLECTIONS`.
- Save a 560-pixel preview under the matching path in `assets/thumbnails/`. The gallery uses it for tiles and opens the original in the image viewer.
- Use `PAGE_PHOTOS` to change hero images, service cards, and editorial photos.
- Use `FEATURED_PHOTOS` to curate the homepage portfolio and `HERO_PHOTOS` to change the slideshow.
- Originals from the Website upload are grouped by subject in `assets/originals/`. The website loads the smaller exports from `assets/photos/`.

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: rotating photo hero, portfolio showcase, services and booking |
| `services.html` | Overview of all three services |
| `photography.html` | Photography detail + photoshoot gallery |
| `video.html` | Videography detail + featured film |
| `drone.html` | Drone detail + aerial gallery |
| `gallery.html` | Full portfolio and category filters |
| `packages.html` | Basic / Standard / Premium |
| `booking.html` | Booking form + full Terms & Conditions |
| `contact.html` | Contact details + enquiry form |
| `faq.html` | Frequently asked questions |
| `privacy.html` | Privacy policy |
| `thank-you.html` | Post-submission confirmation |

## Folder structure

- Root HTML files contain the 13 live pages.
- `css/style.css` contains the shared design.
- `js/site.js` manages business details and shared components.
- `js/photos.js` manages photo paths, categories and descriptions.
- `js/gallery.js` renders the portfolio, filters and image viewer.
- `assets/` holds branding, icons, photography, originals and video.
- Deployment files, manifests, favicons and the service worker stay at the root.

## Forms

Both forms post to [FormSubmit](https://formsubmit.co) and redirect to
`thank-you.html`. To change the receiving inbox, edit the `action` URL on
`booking.html` and `contact.html`.

## Notes

- The service worker is network-first. If you ever do see a stale page while
  developing, hard-refresh (Ctrl+Shift+R) or bump `CACHE_VERSION` in
  `service-worker.js`.
- Call-to-action bands appear only on the home page, the gallery and the FAQ,
  the pages that have no other button doing that job. Service and package pages
  already carry their own buttons, so they don't repeat the ask.

---

**Mreva Holdings (Pty) Ltd**, trading as Mreva Media
Built by [Peacemaker Dev](https://peacemakerdev.co.za)
