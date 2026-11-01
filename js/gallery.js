/* ==========================================================================
   MREVA MEDIA — Galleries & lightbox
   --------------------------------------------------------------------------
   TO ADD PHOTOS: drop the new file into the folder using the same naming
   pattern (e.g. images/wedding/wedding15.jpg) and change that gallery's
   "count" number below. Nothing else needs editing — every grid on every
   page rebuilds itself from this list.
   ========================================================================== */

/* The order here is the order the gallery filter tabs appear in. */
const GALLERIES = {
  wedding:     { title: 'Weddings',    dir: 'images/wedding',     prefix: 'wedding',     count: 14, ext: 'jpg' },
  ceremony:    { title: 'Ceremonies',  dir: 'images/ceremony',    prefix: 'ceremony',    count: 12, ext: 'jpg' },
  tradditional:{ title: 'Traditional', dir: 'images/tradditional',prefix: 'tradditional',count: 18, ext: 'jpg' },
  graduation:  { title: 'Graduations', dir: 'images/graduation',  prefix: 'grad',        count: 17, ext: 'jpg' },
  photoshoot:  { title: 'Portraits',   dir: 'images/photoshoot',  prefix: 'photoshoot',  count: 28, ext: 'jpg' },
  drone:       { title: 'Aerial',      dir: 'images/drone',       prefix: 'drone',       count: 6,  ext: 'jpg' }
};

/* Build the full list of file paths for a gallery */
function galleryPaths(key) {
  const g = GALLERIES[key];
  if (!g) return [];
  return Array.from({ length: g.count },
    (_, i) => `${g.dir}/${g.prefix}${i + 1}.${g.ext}`);
}

/* -------------------------------------------------------------------------
   Grid rendering
   Any element with data-gallery-grid="wedding" is filled automatically.
   Optional: data-limit="6" to show only the first N images.
   ------------------------------------------------------------------------- */
function renderGrid(host) {
  const key   = host.dataset.galleryGrid;
  const limit = parseInt(host.dataset.limit, 10);
  const paths = galleryPaths(key);
  const shown = Number.isFinite(limit) ? paths.slice(0, limit) : paths;
  const label = GALLERIES[key] ? GALLERIES[key].title : key;

  host.innerHTML = shown.map((src, i) => `
    <img src="${src}" alt="${label} photography by Mreva Media"
         loading="lazy" decoding="async"
         data-gallery="${key}" data-index="${i}">`).join('');
}

function renderGrids() {
  document.querySelectorAll('[data-gallery-grid]').forEach(renderGrid);
}

/* -------------------------------------------------------------------------
   Filter tabs
   Put <div data-gallery-tabs></div> above a grid and the tabs build
   themselves from GALLERIES — one category shown at a time, so the page
   loads a handful of photos instead of all 95.
   ------------------------------------------------------------------------- */
function initGalleryTabs() {
  const bar = document.querySelector('[data-gallery-tabs]');
  if (!bar) return;

  const grid = document.querySelector('[data-gallery-grid]');
  if (!grid) return;

  const keys = Object.keys(GALLERIES);
  bar.className = 'gallery-tabs';
  bar.setAttribute('role', 'tablist');
  bar.innerHTML = keys.map(k => `
    <button type="button" role="tab" data-key="${k}"
            aria-selected="${k === grid.dataset.galleryGrid}">
      ${GALLERIES[k].title}
    </button>`).join('');

  bar.addEventListener('click', e => {
    const btn = e.target.closest('button[data-key]');
    if (!btn) return;
    bar.querySelectorAll('button').forEach(b =>
      b.setAttribute('aria-selected', String(b === btn)));
    grid.dataset.galleryGrid = btn.dataset.key;
    renderGrid(grid);
  });
}

/* -------------------------------------------------------------------------
   Lightbox
   ------------------------------------------------------------------------- */
let lbList = [];
let lbIndex = 0;
let lbEl = null;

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

function openLightbox(key, index) {
  lbList = galleryPaths(key);
  if (!lbList.length) return;
  lbIndex = index;
  ensureLightbox();
  paint();
  lbEl.classList.add('is-open');
  document.body.classList.add('nav-open');
  lbEl.querySelector('.lightbox__close').focus();
}

function closeLightbox() {
  if (!lbEl) return;
  lbEl.classList.remove('is-open');
  document.body.classList.remove('nav-open');
}

function step(dir) {
  if (!lbList.length) return;
  lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
  paint();
}

function paint() {
  lbEl.querySelector('img').src = lbList[lbIndex];
  lbEl.querySelector('.lightbox__count').textContent = `${lbIndex + 1} / ${lbList.length}`;
}

/* -------------------------------------------------------------------------
   Boot
   ------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderGrids();
  initGalleryTabs();

  /* Delegated click — works for rendered and hand-written thumbnails */
  document.addEventListener('click', e => {
    const img = e.target.closest('[data-gallery]');
    if (!img) return;
    openLightbox(img.dataset.gallery, parseInt(img.dataset.index, 10) || 0);
  });

  document.addEventListener('keydown', e => {
    if (!lbEl || !lbEl.classList.contains('is-open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft')  step(-1);
  });
});
