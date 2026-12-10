/* ==========================================================================
   MREVA MEDIA Site configuration & shared chrome
   --------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU EDIT TO CHANGE BUSINESS DETAILS.
   The header and footer on every page are built from the SITE object below,
   so one change here updates all 13 pages at once.
   ========================================================================== */

const SITE = {

  /* ---- Business identity ------------------------------------------------ */
  brand:        'Mreva Media',
  legalName:    'Mreva Holdings (Pty) Ltd',
  tradingAs:    'Mreva Media',
  parentLine:   'A Mreva Holdings company',
  regNumber:    '2022/789204/07',   // TODO: replace with the Mreva Holdings registration number
  tagline:      'Capturing timeless memories with creativity and passion.',
  location:     'Mandeni, KwaZulu-Natal, South Africa',

  /* ---- Contact ---------------------------------------------------------- */
  phonePrimary:   '079 048 1198',
  phoneSecondary: '076 079 5077',
  whatsapp:       '27790481198',           // international format, no + or spaces
  email:          'mrevasimiso17@gmail.com',

  /* ---- Social ----------------------------------------------------------- */
  social: [
    { name: 'Facebook',  icon: 'facebook',  url: 'https://www.facebook.com/share/16ppGU4Q1E/' },
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/mrevawangempela' },
    { name: 'TikTok',    icon: 'tiktok',    url: 'https://www.tiktok.com/@mrevawangempelamn' },
    { name: 'YouTube',   icon: 'youtube',   url: 'https://youtube.com/@mrevamedia' }
  ],

  /* ---- Brand assets ----------------------------------------------------- */
  logo:         'assets/brand/mreva-media-horizontal-lg.png',
  logoFooter:   'assets/brand/mreva-media-horizontal-lg.png',

  /* ---- Navigation ------------------------------------------------------- */
  nav: [
    { label: 'Home',     href: 'index.html'     },
    { label: 'Services', href: 'services.html'  },
    { label: 'Gallery',  href: 'gallery.html'   },
    { label: 'Packages', href: 'packages.html'  },
    { label: 'About',    href: 'about.html'     },
    { label: 'Contact',  href: 'contact.html'   }
  ],

  /* ---- Footer link columns ---------------------------------------------- */
  footerLinks: [
    {
      heading: 'Quick Links',
      items: [
        { label: 'Home',     href: 'index.html'    },
        { label: 'Gallery',  href: 'gallery.html'  },
        { label: 'Packages', href: 'packages.html' },
        { label: 'Booking',  href: 'booking.html'  },
        { label: 'FAQs',     href: 'faq.html'      }
      ]
    },
    {
      heading: 'Services',
      items: [
        { label: 'Photography',    href: 'photography.html' },
        { label: 'Videography',    href: 'video.html'       },
        { label: 'Drone Coverage', href: 'drone.html'       },
        { label: 'All Services',   href: 'services.html'    },
        { label: 'About Us',       href: 'about.html'       }
      ]
    }
  ],

  /* ---- Credit ----------------------------------------------------------- */
  developer:    'Peacemaker Dev',
  developerUrl: 'https://peacemakerdev.co.za'
};


/* ==========================================================================
   Below this line is machinery. You shouldn't need to change it.
   ========================================================================== */

const ARROW = '<svg class="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* Inline icons. They inherit the surrounding text colour, so they always match
   the palette, so no coloured brand PNGs breaking the charcoal/gold scheme. */
const ICON_PATHS = {
  facebook:  '<path fill="currentColor" d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',
  tiktok:    '<path fill="currentColor" d="M16.5 2h-3v13.2a2.6 2.6 0 1 1-2.1-2.55V9.5A5.75 5.75 0 1 0 16.5 15.2V8.6a6.6 6.6 0 0 0 3.9 1.27v-3A3.7 3.7 0 0 1 16.5 2Z"/>',
  youtube:   '<path fill="currentColor" d="M22.5 7.3a2.7 2.7 0 0 0-1.9-1.9C18.9 5 12 5 12 5s-6.9 0-8.6.4A2.7 2.7 0 0 0 1.5 7.3 28 28 0 0 0 1.1 12a28 28 0 0 0 .4 4.7 2.7 2.7 0 0 0 1.9 1.9c1.7.4 8.6.4 8.6.4s6.9 0 8.6-.4a2.7 2.7 0 0 0 1.9-1.9 28 28 0 0 0 .4-4.7 28 28 0 0 0-.4-4.7ZM9.9 15.2V8.8l5.6 3.2-5.6 3.2Z"/>',
  whatsapp:  '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22.3l5.3-1.4A10 10 0 1 0 12 2Zm0 18.1c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.6-5.8c-.25-.13-1.5-.74-1.73-.82-.23-.09-.4-.13-.57.12s-.65.82-.8 1c-.15.17-.3.19-.55.06a6.6 6.6 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.68c-.14-.25 0-.38.11-.5l.38-.44c.12-.15.16-.25.25-.42a.46.46 0 0 0 0-.44c-.07-.12-.57-1.37-.78-1.88-.2-.48-.41-.42-.57-.43h-.48a.93.93 0 0 0-.67.31 2.83 2.83 0 0 0-.88 2.1A4.9 4.9 0 0 0 9.07 15a11.2 11.2 0 0 0 4.3 3.8 5 5 0 0 0 2.27.44 2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .15-1.2c-.06-.11-.23-.18-.48-.3Z"/>',
  phone:     '<path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.25 1l-2.22 2.23Z"/>',
  email:     '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M3.5 7 12 13l8.5-6" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  pin:       '<path d="M12 21.5s7-6.2 7-11.3A7 7 0 0 0 5 10.2c0 5.1 7 11.3 7 11.3Z" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="12" cy="10" r="2.6" stroke="currentColor" stroke-width="1.7" fill="none"/>'
};

function icon(name, size) {
  const d = ICON_PATHS[name];
  if (!d) return '';
  const s = size || 18;
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
}

/* ---- Header -------------------------------------------------------------- */
function buildHeader() {
  const host = document.querySelector('[data-site-header]');
  if (!host) return;

  const current = location.pathname.split('/').pop() || 'index.html';

  const links = SITE.nav.map(item => {
    const active = item.href === current ? ' aria-current="page"' : '';
    return `<a href="${item.href}"${active}>${item.label}</a>`;
  }).join('');

  host.className = 'site-header';
  host.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="${SITE.brand} home">
        <img src="${SITE.logo}" alt="${SITE.brand}" width="1207" height="360" decoding="async">
      </a>
      <nav class="nav" id="primaryNav">
        ${links}
        <a class="btn btn--solid" href="booking.html">Book a Shoot ${ARROW}</a>
      </nav>
      <div class="nav-actions">
        <a class="btn btn--gold-ghost btn--sm" href="booking.html">Book a Shoot</a>
        <button class="nav-toggle" id="navToggle" aria-expanded="false"
                aria-controls="primaryNav" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>`;

  const toggle = host.querySelector('#navToggle');
  const nav    = host.querySelector('#primaryNav');

  function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    host.classList.toggle('is-menu-open', open);
    document.body.classList.toggle('nav-open', open);
    if (open) {
      nav.scrollTop = 0;
      nav.querySelector('a').focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', () => setMenuOpen(!nav.classList.contains('is-open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) setMenuOpen(false);
  }));
  host.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !nav.classList.contains('is-open')) return;
    setMenuOpen(false);
    toggle.focus();
  });
  window.matchMedia('(min-width: 921px)').addEventListener('change', event => {
    if (event.matches && nav.classList.contains('is-open')) setMenuOpen(false);
  });

  const onScroll = () => host.classList.toggle('is-stuck', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---- Footer -------------------------------------------------------------- */
function buildFooter() {
  const host = document.querySelector('[data-site-footer]');
  if (!host) return;

  const columns = SITE.footerLinks.map(col => `
    <div>
      <h4>${col.heading}</h4>
      <ul>${col.items.map(i => `<li><a href="${i.href}">${i.label}</a></li>`).join('')}</ul>
    </div>`).join('');

  const socials = SITE.social.map(s => `
    <a href="${s.url}" target="_blank" rel="noopener" aria-label="${SITE.brand} on ${s.name}">
      ${icon(s.icon, 18)}
    </a>`).join('');

  host.className = 'site-footer';
  host.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="${SITE.logoFooter}" alt="${SITE.brand}" width="1207" height="360" loading="lazy" decoding="async">
          <p class="holdings">${SITE.parentLine}</p>
          <p>${SITE.tagline}</p>
          <div class="socials">${socials}</div>
        </div>
        ${columns}
        <div class="footer-contact">
          <h4>Get in Touch</h4>
          <p><a href="tel:${SITE.phonePrimary.replace(/\s/g, '')}">${SITE.phonePrimary}</a></p>
          <p><a href="tel:${SITE.phoneSecondary.replace(/\s/g, '')}">${SITE.phoneSecondary}</a></p>
          <p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
          <p>${SITE.location}</p>
          <a class="btn btn--gold-ghost btn--sm" href="https://wa.me/${SITE.whatsapp}"
             target="_blank" rel="noopener" style="margin-top:.5rem">WhatsApp Us ${ARROW}</a>
        </div>
      </div>
      <div class="footer-legal">
        <p>&copy; <span data-year></span> ${SITE.legalName}, trading as ${SITE.tradingAs}.
           Reg No. ${SITE.regNumber}. All rights reserved.</p>
        <nav>
          <a href="booking.html#terms">Terms &amp; Conditions</a>
          <a href="privacy.html">Privacy Policy</a>
          <a href="${SITE.developerUrl}" target="_blank" rel="noopener">Built by ${SITE.developer}</a>
        </nav>
      </div>
    </div>`;

  host.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---- Floating WhatsApp --------------------------------------------------- */
function buildWhatsApp() {
  if (document.querySelector('.wa-float')) return;
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.href = `https://wa.me/${SITE.whatsapp}`;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Chat with us on WhatsApp');
  a.innerHTML = icon('whatsapp', 26);
  document.body.appendChild(a);
}

/* ---- Reveal on scroll ---------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.05 });

  items.forEach(el => io.observe(el));
}

/* ---- Fill any [data-site="key"] placeholder in page content -------------- */
function fillTokens() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = icon(el.dataset.icon, parseInt(el.dataset.iconSize, 10) || 18);
  });
  document.querySelectorAll('[data-site]').forEach(el => {
    const value = SITE[el.dataset.site];
    if (typeof value === 'string') el.textContent = value;
  });
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
  document.querySelectorAll('[data-wa-link]').forEach(el => {
    el.href = `https://wa.me/${SITE.whatsapp}`;
  });
  document.querySelectorAll('[data-mail-link]').forEach(el => {
    el.href = `mailto:${SITE.email}`;
  });
  document.querySelectorAll('[data-tel-link]').forEach(el => {
    el.href = `tel:${SITE.phonePrimary.replace(/\s/g, '')}`;
  });
}

/* ---- Click-to-load video -------------------------------------------------
   The video file is large, so it is only fetched once the visitor presses
   play. Until then the block is just a poster image.
   -------------------------------------------------------------------------- */
function initLazyVideo() {
  document.querySelectorAll('.video-lazy').forEach(box => {
    const src = box.dataset.videoSrc;
    if (!src) return;

    const load = () => {
      const v = document.createElement('video');
      v.src = src;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      box.innerHTML = '';
      box.classList.remove('video-lazy');
      box.appendChild(v);
      v.play().catch(() => {});   // if autoplay is blocked, controls are there
    };

    box.addEventListener('click', load, { once: true });
    const btn = box.querySelector('.video-lazy__play');
    if (btn) btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); load(); }
    });
  });
}

/* ---- Boot ---------------------------------------------------------------- */
function initHeroRotation() {
  const hero = document.querySelector('[data-photo-rotation]');
  if (!hero) return;

  const slides = HERO_PHOTOS.map(([category, id, position]) => ({
    photo: portfolioPhoto(category, id), position
  })).filter(slide => slide.photo);
  if (slides.length < 2) return;

  const images = [...hero.querySelectorAll('.hero__media img')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let imageIndex = 0;
  let timer;
  let inView = true;

  images[0].classList.add('is-active');
  images[0].style.objectPosition = slides[0].position;

  function schedule() {
    clearTimeout(timer);
    if (!reducedMotion.matches && inView && !document.hidden) timer = setTimeout(advanceSlide, 6500);
  }

  async function advanceSlide() {
    clearTimeout(timer);
    index = (index + 1) % slides.length;
    const { photo, position } = slides[index];
    const next = images[1 - imageIndex];
    next.src = photo.src;
    next.style.objectPosition = position;
    try {
      await next.decode();
      next.hidden = false;
      next.classList.add('is-active');
      images[imageIndex].classList.remove('is-active');
      imageIndex = 1 - imageIndex;
    } catch {
      // Keep the current photograph visible if a slide cannot be loaded.
    }
    schedule();
  }

  reducedMotion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    observer.observe(hero);
  }
  schedule();
}

document.addEventListener('DOMContentLoaded', () => {
  buildHeader();
  buildFooter();
  buildWhatsApp();
  fillTokens();
  initReveal();
  initLazyVideo();
  initHeroRotation();
});
