# Mreva Media — Website

Official website for **Mreva Media**, the photography, videography and drone
business of **Mreva Holdings (Pty) Ltd**, based in Mandeni, KwaZulu-Natal.

Plain HTML, CSS and JavaScript. No frameworks, no build step — open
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
--gold:  #D4A33C;   /* the logo gold — the only accent colour on the site */
--chrome:#C9CBD1;   /* the logo's silver */
```

Change `--gold` and the entire site re-themes. The palette is deliberately
small: charcoal, one gold, one chrome, and neutral text. Nothing else.

### 3. Photos → `images/` + `js/gallery.js`

Galleries are generated from the `GALLERIES` list in `js/gallery.js`:

```js
wedding: { title: 'Wedding', dir: 'images/wedding', prefix: 'wedding', count: 14, ext: 'jpg' }
```

**To add photos:** save the new file into the folder following the same naming
pattern (`wedding15.jpg`, `wedding16.jpg` …) and change `count` to the new
total. Every grid and lightbox across the site updates automatically — you
never edit HTML to add a photo.

**To add a whole new category:** add one line to `GALLERIES`, then drop
`<div class="gallery-grid" data-gallery-grid="yourkey"></div>` on any page.

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, services, work, testimonials, giving back |
| `services.html` | Overview of all three services |
| `photography.html` | Photography detail + photoshoot gallery |
| `video.html` | Videography detail + featured film |
| `drone.html` | Drone detail + aerial gallery |
| `gallery.html` | Full portfolio, six categories |
| `packages.html` | Basic / Standard / Premium |
| `booking.html` | Booking form + full Terms & Conditions |
| `contact.html` | Contact details + enquiry form |
| `faq.html` | Frequently asked questions |
| `privacy.html` | Privacy policy |
| `thank-you.html` | Post-submission confirmation |

## Folder structure

```
/
├── *.html                  all 13 pages (must stay at root — these are the live URLs)
├── css/
│   └── style.css           the whole design system
├── js/
│   ├── site.js             business config + header/footer/WhatsApp button
│   └── gallery.js          gallery data + lightbox
├── images/
│   ├── brand/              Mreva Media and Mreva Holdings logos
│   ├── icon/               legacy PNG icons (site icons are now inline SVG)
│   ├── wedding/  ceremony/  tradditional/
│   ├── graduation/  photoshoot/  drone/  team/
├── videos/
├── service-worker.js       must stay at root to control the whole site
├── manifest.json, site.webmanifest, sitemap.xml, robots.txt, CNAME
└── favicon.*, apple-touch-icon.png, web-app-manifest-*.png   (root by convention)
```

`service-worker.js`, the favicons and the HTML pages have to stay at root —
everything else is grouped.

---

## Forms

Both forms post to [FormSubmit](https://formsubmit.co) and redirect to
`thank-you.html`. To change the receiving inbox, edit the `action` URL on
`booking.html` and `contact.html`.

## Notes

- Images are the heaviest part of the site. Several originals are 5–12 MB.
  Resizing the largest ones to roughly 2000px on the long edge, at ~80% JPEG
  quality, will noticeably speed up the gallery without visible quality loss.
- The service worker is network-first. If you ever do see a stale page while
  developing, hard-refresh (Ctrl+Shift+R) or bump `CACHE_VERSION` in
  `service-worker.js`.
- Call-to-action bands appear only on the home page, the gallery and the FAQ —
  the pages that have no other button doing that job. Service and package pages
  already carry their own buttons, so they don't repeat the ask.

---

**Mreva Holdings (Pty) Ltd**, trading as Mreva Media
Built by [Peacemaker Dev](https://peacemakerdev.co.za)
