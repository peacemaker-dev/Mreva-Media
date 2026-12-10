/* Mreva Media gallery filters and lightbox. Photo data lives in photos.js. */

function renderGrid(host) {
  const key   = host.dataset.galleryGrid;
  const limit = parseInt(host.dataset.limit, 10);
  const photos = GALLERIES[key]?.photos ?? [];
  const shown = Number.isFinite(limit) ? photos.slice(0, limit) : photos;
  host.replaceChildren(...shown.map(photo => makeThumbnail(key, photo)));
}

function filteredPhotos(key) {
  if (key !== 'all') return (GALLERIES[key]?.photos ?? []).map(photo => ({ ...photo, category: key }));

  const collections = Object.keys(GALLERIES).map(filteredPhotos);
  return Array.from({ length: Math.max(...collections.map(photos => photos.length)) },
    (_, index) => collections.flatMap(photos => photos[index] ? [photos[index]] : [])
  ).flat();
}

function makeThumbnail(category, photo) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'photo-trigger';
  button.dataset.gallery = category;
  button.dataset.photoId = photo.id;
  const image = document.createElement('img');
  image.alt = photo.alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.addEventListener('error', () => { image.src = photo.src; }, { once: true });
  image.src = photo.src.replace('assets/photos/', 'assets/thumbnails/').toLowerCase();
  button.appendChild(image);
  return button;
}

function renderFeaturedPhotos() {
  const host = document.querySelector('[data-featured-photos]');
  if (!host) return;
  for (const [category, id] of FEATURED_PHOTOS) {
    const photo = portfolioPhoto(category, id);
    if (photo) host.appendChild(makeThumbnail(category, photo));
  }
}

function renderGrids() {
  document.querySelectorAll('[data-gallery-grid]:not([data-gallery-page-size])').forEach(renderGrid);
}

/* -------------------------------------------------------------------------
   Filter tabs
   Put <div data-gallery-tabs></div> above a grid and the tabs build
   themselves from GALLERIES, one category shown at a time.
   ------------------------------------------------------------------------- */
function initGalleryTabs() {
  const bar = document.querySelector('[data-gallery-tabs]');
  if (!bar) return;

  const grid = document.querySelector('[data-gallery-grid]');
  if (!grid) return;

  const keys = ['all', ...Object.keys(GALLERIES).filter(key => GALLERIES[key].photos.length)];
  const category = new URLSearchParams(location.search).get('category');
  if (keys.includes(category)) grid.dataset.galleryGrid = category;
  const more = document.querySelector('[data-gallery-more]');
  const count = document.querySelector('[data-gallery-count]');
  const pageSize = Number(grid.dataset.galleryPageSize);
  let photos;
  let shown;

  function showMore() {
    const batch = photos.slice(shown, shown + pageSize);
    grid.append(...batch.map(photo => makeThumbnail(photo.category, photo)));
    shown += batch.length;
    count.textContent = `${shown} of ${photos.length} photos`;
    more.hidden = shown >= photos.length;
  }

  function changeCategory(key) {
    grid.dataset.galleryGrid = key;
    photos = filteredPhotos(key);
    shown = 0;
    grid.replaceChildren();
    showMore();
  }
  bar.className = 'gallery-tabs';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Filter portfolio by category');
  bar.innerHTML = keys.map(k => `
    <button type="button" data-key="${k}"
            aria-pressed="${k === grid.dataset.galleryGrid}">
      ${k === 'all' ? 'All Photos' : GALLERIES[k].title}
    </button>`).join('');

  bar.addEventListener('click', e => {
    const btn = e.target.closest('button[data-key]');
    if (!btn) return;
    bar.querySelectorAll('button').forEach(b =>
      b.setAttribute('aria-pressed', String(b === btn)));
    changeCategory(btn.dataset.key);
  });
  more.addEventListener('click', () => {
    const firstNewIndex = shown;
    showMore();
    grid.children[firstNewIndex]?.focus();
  });
  changeCategory(grid.dataset.galleryGrid);
}

/* -------------------------------------------------------------------------
   Lightbox
   ------------------------------------------------------------------------- */
let lbList = [];
let lbIndex = 0;
let lbEl = null;
let lbTrigger = null;

function ensureLightbox() {
  if (lbEl) return lbEl;

  lbEl = document.createElement('div');
  lbEl.className = 'lightbox';
  lbEl.id = 'lightbox';
  lbEl.setAttribute('role', 'dialog');
  lbEl.setAttribute('aria-modal', 'true');
  lbEl.setAttribute('aria-label', 'Image viewer');
  lbEl.innerHTML = `
    <button class="lightbox__close" aria-label="Close">&times;</button>
    <button class="lightbox__nav lightbox__nav--prev" aria-label="Previous image">&#10094;</button>
    <img alt="">
    <button class="lightbox__nav lightbox__nav--next" aria-label="Next image">&#10095;</button>
    <p class="lightbox__count"></p>`;
  document.body.appendChild(lbEl);

  lbEl.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
  lbEl.querySelector('.lightbox__nav--prev').addEventListener('click', e => { e.stopPropagation(); step(-1); });
  lbEl.querySelector('.lightbox__nav--next').addEventListener('click', e => { e.stopPropagation(); step(1); });
  lbEl.addEventListener('click', e => { if (e.target === lbEl) closeLightbox(); });

  /* Swipe */
  let startX = 0;
  lbEl.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX; }, { passive: true });
  lbEl.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].screenX - startX;
    if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
  }, { passive: true });

  return lbEl;
}

function openLightbox(trigger) {
  const grid = trigger.closest('[data-gallery-page-size]');
  lbList = filteredPhotos(grid?.dataset.galleryGrid ?? trigger.dataset.gallery);
  lbIndex = lbList.findIndex(photo =>
    photo.category === trigger.dataset.gallery && photo.id === trigger.dataset.photoId);
  if (lbIndex < 0) return;
  lbTrigger = trigger;
  ensureLightbox();
  paint();
  lbEl.classList.add('is-open');
  document.body.classList.add('nav-open');
  lbEl.querySelector('.lightbox__close').focus();
}

function closeLightbox() {
  if (!lbEl?.classList.contains('is-open')) return;
  lbEl.classList.remove('is-open');
  document.body.classList.remove('nav-open');
  lbTrigger?.focus();
}

function step(dir) {
  if (!lbList.length) return;
  lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
  paint();
}

function paint() {
  const image = lbEl.querySelector('img');
  image.src = lbList[lbIndex].src;
  image.alt = lbList[lbIndex].alt;
  lbEl.querySelector('.lightbox__count').textContent = `${lbIndex + 1} / ${lbList.length}`;
}

/* -------------------------------------------------------------------------
   Boot
   ------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderGrids();
  renderFeaturedPhotos();
  initGalleryTabs();

  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-gallery][data-photo-id]');
    if (trigger) openLightbox(trigger);
  });

  document.addEventListener('keydown', e => {
    if (!lbEl || !lbEl.classList.contains('is-open')) return;
    if (e.key === 'Tab') {
      const controls = [...lbEl.querySelectorAll('button')];
      const edge = e.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? controls.at(-1) : controls[0]).focus();
      }
    }
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft')  step(-1);
  });
});
