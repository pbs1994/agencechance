// Site-wide behaviour: header state, overlay menu, reveal-on-scroll,
// consent banner, lightbox, contact form and hero video.

declare global {
  interface Window { dataLayer: unknown[]; gtag: (...args: unknown[]) => void }
}

/* ---------- Header: always sticky; transparent over the hero only while the page is at the top ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Language dropdown ---------- */
const dd = document.querySelector<HTMLElement>('[data-langdd]');
const ddBtn = dd?.querySelector<HTMLButtonElement>('[data-langdd-btn]');
const ddList = dd?.querySelector<HTMLElement>('[data-langdd-list]');
const setDd = (open: boolean) => {
  if (!ddBtn || !ddList) return;
  ddBtn.setAttribute('aria-expanded', String(open));
  ddList.hidden = !open;
  header?.classList.toggle('is-open', open);
};
ddBtn?.addEventListener('click', () => setDd(ddList!.hidden));
document.addEventListener('click', (e) => { if (dd && !dd.contains(e.target as Node)) setDd(false); });
dd?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !ddList!.hidden) { setDd(false); ddBtn!.focus(); }
});
dd?.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget as Node | null)) setDd(false); });

/* ---------- Menu ---------- */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
function setMenu(open: boolean) {
  if (!menu || !openBtn) return;
  openBtn.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('is-locked', open);
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    closeBtn?.focus();
  } else {
    menu.classList.remove('is-open');
    setTimeout(() => (menu.hidden = true), 500);
    openBtn.focus();
  }
}
openBtn?.addEventListener('click', () => setMenu(true));
closeBtn?.addEventListener('click', () => setMenu(false));
menu?.addEventListener('click', (e) => { if (e.target === menu) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu && !menu.hidden) setMenu(false);
});

/* ---------- Contact drawer (header "Contact us" + floating button) ---------- */
const cd = document.querySelector<HTMLDialogElement>('[data-cdrawer]');
if (cd) {
  let opener: HTMLElement | null = null;
  const closeCd = () => {
    if (!cd.open) return;
    cd.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    const done = () => { cd.close(); opener?.focus(); };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) done();
    else setTimeout(done, 450);
  };
  // Header button, floating button and every in-content "#contact" link open the drawer
  document.addEventListener('click', (e) => {
    const b = (e.target as Element | null)?.closest<HTMLElement>('[data-cdrawer-open], a[href="#contact"]');
    if (!b || cd.open) return;
    e.preventDefault();
    opener = b;
    document.querySelector<HTMLElement>('[data-menu]:not([hidden]) [data-menu-close]')?.click();
    cd.showModal();
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => cd.classList.add('is-open'));
  });
  cd.querySelector('[data-cdrawer-close]')?.addEventListener('click', closeCd);
  cd.addEventListener('cancel', (e) => { e.preventDefault(); closeCd(); });
  cd.addEventListener('click', (e) => { if (e.target === cd) closeCd(); });
}

/* ---------- Gallery: masonry in reading order ----------
   CSS columns fill top-to-bottom, so photos read column by column. Here each photo goes, in order,
   into the shortest column, so the grid reads left to right like the lightbox carousel. */
const layoutGallery = (g: HTMLElement) => {
  const items = [...g.children] as HTMLElement[];
  const W = g.clientWidth;
  const small = window.matchMedia('(max-width: 600px)').matches;
  const gap = small ? 8 : 16;
  const n = small ? 2 : Math.max(1, Math.min(3, Math.floor((W + gap) / (288 + gap))));
  const colW = (W - gap * (n - 1)) / n;
  const heights = new Array(n).fill(0);
  items.forEach((el) => {
    const im = el.querySelector('img');
    const ratio = im && im.width && im.height ? Number(im.getAttribute('height')) / Number(im.getAttribute('width')) : 1;
    const c = heights.indexOf(Math.min(...heights));
    el.style.left = `${c * (colW + gap)}px`;
    el.style.top = `${heights[c]}px`;
    el.style.width = `${colW}px`;
    heights[c] += colW * ratio + gap;
  });
  g.style.height = `${Math.max(...heights) - gap}px`;
  g.classList.add('is-masonry');
};
const galleries = [...document.querySelectorAll<HTMLElement>('[data-gallery]')];
if (galleries.length) {
  const run = () => galleries.forEach(layoutGallery);
  run();
  new ResizeObserver(run).observe(document.documentElement);
}

/* ---------- Reveal ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }),
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
document.querySelectorAll('.reveal, .reveal-img').forEach((el) => io.observe(el));

/* ---------- Consent ---------- */
const banner = document.querySelector<HTMLElement>('[data-consent]');
const readConsent = () => { try { return localStorage.getItem('ac-consent'); } catch { return null; } };
if (banner && !readConsent()) banner.hidden = false;
document.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach((b) =>
  b.addEventListener('click', () => {
    const v = b.dataset.consentChoice as 'granted' | 'denied';
    try { localStorage.setItem('ac-consent', v); } catch { /* private mode */ }
    window.gtag?.('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    if (banner) banner.hidden = true;
  }),
);
document.querySelector('[data-consent-open]')?.addEventListener('click', () => { if (banner) banner.hidden = false; });

/* ---------- Hero video: only autoplay when allowed and not on data saver ---------- */
document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || saveData) return;
  const small = window.matchMedia('(max-width: 760px)').matches;
  v.src = small ? v.dataset.srcSmall! : v.dataset.src!;
  v.play().catch(() => { /* autoplay refused: poster stays */ });
});

/* ---------- Lightbox ---------- */
const lb = document.querySelector<HTMLDialogElement>('[data-lightbox]');
if (lb) {
  const img = lb.querySelector('img')!;
  let items: HTMLAnchorElement[] = [];
  let idx = 0;
  const show = (i: number) => {
    idx = (i + items.length) % items.length;
    img.src = items[idx].href;
    img.alt = items[idx].querySelector('img')?.alt ?? '';
  };
  document.querySelectorAll<HTMLAnchorElement>('[data-gallery] a').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      items = [...a.closest('[data-gallery]')!.querySelectorAll<HTMLAnchorElement>('a')];
      show(items.indexOf(a));
      lb.showModal();
    }),
  );
  lb.querySelector('[data-lb-prev]')?.addEventListener('click', () => show(idx - 1));
  lb.querySelector('[data-lb-next]')?.addEventListener('click', () => show(idx + 1));
  lb.querySelector('[data-lb-close]')?.addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
}

/* ---------- Contact form ---------- */
document.querySelectorAll<HTMLFormElement>('form[data-contact]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const started = Date.now();
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = form.dataset.sending ?? '…';
    const data = new FormData(form);
    data.set('elapsed', String(Math.round((Date.now() - started) / 1000)));
    data.set('page', location.pathname);
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const json = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !json.ok) throw new Error('send failed');
      form.reset();
      status.textContent = form.dataset.ok ?? 'OK';
      status.dataset.state = 'ok';
      window.dataLayer?.push({ event: 'generate_lead', form_id: form.dataset.form ?? 'contact', page_path: location.pathname });
    } catch {
      status.textContent = form.dataset.error ?? 'Error';
      status.dataset.state = 'error';
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
});

/* ---------- Reviews slider ---------- */
document.querySelectorAll<HTMLElement>('[data-slider]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const step = () => (track.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? 300;
  root.querySelector('[data-prev]')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  root.querySelector('[data-next]')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  const bar = root.querySelector<HTMLElement>('[data-progress]');
  if (bar) {
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const share = track.clientWidth / track.scrollWidth;
      bar.style.width = `${share * 100}%`;
      bar.style.left = `${max > 0 ? (track.scrollLeft / max) * (1 - share) * 100 : 0}%`;
    };
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
});

export {};
