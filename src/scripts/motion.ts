import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Everything created for a page lives in one matchMedia scope, so a view-transition
// navigation can revert it in one call before the next page builds its own.
let scope: gsap.MatchMedia | null = null;
let teardown: Array<() => void> = [];

const on = <K extends keyof HTMLElementEventMap>(el: Element | Document | Window, type: K | string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
  el.addEventListener(type, fn as EventListener, opts);
  teardown.push(() => el.removeEventListener(type, fn as EventListener, opts));
};

// The phone menu. Its listeners are delegated on the document and bound once for the life of the
// tab, so they keep working whichever page a view transition has swapped in.
const phone = window.matchMedia('(max-width: 60rem)');
const navParts = () => {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  return { nav, toggle: nav?.querySelector<HTMLButtonElement>('[data-nav-toggle]') ?? null, sheet: nav?.querySelector<HTMLElement>('[data-nav-sheet]') ?? null };
};
const menuOpen = () => document.documentElement.hasAttribute('data-menu-open');
function setMenu(open: boolean, refocus = false) {
  const { nav, toggle, sheet } = navParts();
  document.documentElement.toggleAttribute('data-menu-open', open);
  if (!nav || !toggle || !sheet) return;
  nav.toggleAttribute('data-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', (open ? toggle.dataset.closeLabel : toggle.dataset.openLabel) ?? '');
  sheet.inert = phone.matches && !open;
  if (refocus) toggle.focus();
}
document.addEventListener('click', (e) => {
  const t = e.target as Element | null;
  if (!t?.closest) return;
  if (t.closest('[data-nav-toggle]')) { setMenu(!menuOpen()); return; }
  if (!menuOpen()) return;
  if (t.closest('[data-nav-sheet] a')) { setMenu(false); return; }
  if (t.closest('[data-nav-backdrop]') || !t.closest('[data-nav]')) setMenu(false, !!t.closest('[data-nav-backdrop]'));
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen()) setMenu(false, true); });
phone.addEventListener('change', () => setMenu(false));
['astro:before-preparation', 'astro:after-swap', 'astro:page-load'].forEach((type) => document.addEventListener(type, () => setMenu(false)));
// A view-transition swap replaces the attributes on <html>, so the script marker has to be put back.
document.addEventListener('astro:after-swap', () => document.documentElement.classList.add('js'));
window.addEventListener('pageshow', () => setMenu(false));
window.addEventListener('popstate', () => setMenu(false));

function mailForm() {
  document.querySelectorAll<HTMLFormElement>('form[data-mailto]').forEach((form) => {
    const help = form.querySelector<HTMLElement>('[aria-live]');
    on(form, 'submit', (e: SubmitEvent) => {
      e.preventDefault();
      const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')];
      const bad = fields.filter((f) => !f.checkValidity());
      fields.forEach((f) => f.setAttribute('aria-invalid', String(bad.includes(f))));
      if (bad.length) { if (help) help.textContent = form.dataset.invalid ?? ''; bad[0].focus(); return; }
      const data = new FormData(form);
      const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
      window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(form.dataset.subject ?? '')}&body=${encodeURIComponent(body)}`;
      if (help) help.textContent = form.dataset.opened ?? '';
    });
  });
}

function splitHeads() {
  gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
    if (ScrollTrigger.isInViewport(el)) return; // already on screen at load: leave it alone, no flash
    SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'split-line',
      onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
    });
  });
}

function reveals() {
  const items = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter((el) => !ScrollTrigger.isInViewport(el));
  if (!items.length) return;
  gsap.set(items, { autoAlpha: 0, y: 28 });
  ScrollTrigger.batch(items, {
    start: 'top 90%', once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08, overwrite: true, clearProps: 'transform,opacity,visibility' }),
  });
}

function marquee() {
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-marquee-track]');
    const toggle = root.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
    if (!track) return;
    const loop = gsap.to(track, { xPercent: -50, duration: 42, ease: 'none', repeat: -1 });
    const state = { seen: true, hover: false, focus: false, held: false };
    const sync = () => {
      const run = state.seen && !state.hover && !state.focus && !state.held;
      gsap.to(loop, { timeScale: run ? 1 : 0, duration: 0.5, ease: 'power2.out', overwrite: true });
      root.toggleAttribute('data-held', state.held);
      toggle?.setAttribute('aria-label', state.held ? toggle.dataset.playLabel! : toggle.dataset.pauseLabel!);
    };
    if (toggle) on(toggle, 'click', () => { state.held = !state.held; sync(); });
    on(root, 'pointerenter', () => { state.hover = true; sync(); });
    on(root, 'pointerleave', () => { state.hover = false; sync(); });
    on(root, 'focusin', () => { state.focus = true; sync(); });
    on(root, 'focusout', () => { state.focus = false; sync(); });
    const io = new IntersectionObserver(([entry]) => { state.seen = entry.isIntersecting; sync(); });
    io.observe(root);
    teardown.push(() => io.disconnect());
  });
}

function stack(blur: boolean) {
  document.querySelectorAll<HTMLElement>('[data-stack]').forEach((root) => {
    const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]', root);
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const depth = cards.length - 1 - i;
      // As the next card rises over this one, this one settles back: smaller, dimmer, slightly soft.
      gsap.to(card, {
        scale: 1 - Math.min(depth, 4) * 0.022, ...(blur ? { filter: 'blur(4px) brightness(0.94)' } : {}), ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${parseFloat(getComputedStyle(next.parentElement!).top) || 100}px`, scrub: 0.4, invalidateOnRefresh: true },
      });
    });
  });
}

function parallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const img = el.querySelector('img');
    if (!img) return;
    gsap.fromTo(img, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function magnetic() {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    on(el, 'pointermove', (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.22);
      y((e.clientY - (r.top + r.height / 2)) * 0.3);
    });
    on(el, 'pointerleave', () => { x(0); y(0); });
  });
}

function init() {
  destroy();
  setMenu(false);
  mailForm();
  scope = gsap.matchMedia();
  scope.add(
    { motion: '(prefers-reduced-motion: no-preference)', fine: '(hover: hover) and (pointer: fine)', wide: '(min-width: 60.01rem) and (min-height: 640px)' },
    (ctx) => {
      const { motion, fine, wide } = ctx.conditions as Record<string, boolean>;
      if (!motion) return;
      const mark = teardown.length;
      splitHeads();
      reveals();
      marquee();
      parallax();
      if (wide) stack(fine);
      if (fine) magnetic();
      return () => teardown.splice(mark).forEach((fn) => fn());
    },
  );
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function destroy() {
  teardown.forEach((fn) => fn());
  teardown = [];
  scope?.revert();
  scope = null;
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', destroy);
