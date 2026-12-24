(function () {
  'use strict';

  /* ---------- Entrance driver (self-cleaning) ---------- */
  (function entrance() {
    const root = document.documentElement;
    if (!root.classList.contains('anim')) return;
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const guard = new Promise(done => setTimeout(done, 500));
    Promise.race([fonts, guard]).then(() => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        root.classList.add('play');
        setTimeout(() => root.classList.remove('anim', 'play'), 2200);
      }));
    });
  })();

  /* ---------- Menu ---------- */
  const burger = document.querySelector('.burger');
  const house = document.querySelector('.menu-desktop');
  const overlay = document.querySelector('.menu-overlay');
  const mobile = matchMedia('(max-width: 767px)');
  let menuOpen = false;
  let opener = null;

  function setMenu(open) {
    menuOpen = open;
    burger.dataset.open = overlay.dataset.open = String(open);
    burger.setAttribute('aria-expanded', String(open));
    house.setAttribute('aria-expanded', String(open));
    overlay.inert = !open;                       // hidden links stay out of the tab order
    document.body.style.overflow = open && mobile.matches ? 'hidden' : '';
  }
  function toggle(e) { opener = e.currentTarget; setMenu(!menuOpen); }

  burger.addEventListener('click', toggle);
  house.addEventListener('click', toggle);
  overlay.querySelectorAll('.menu-scrim, .menu-link, .menu-cta')
    .forEach(n => n.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !menuOpen) return;
    setMenu(false);
    if (opener) opener.focus();
  });

  /* ---------- Cursor spotlight ---------- */
  const SPOTLIGHT_R = 420;   // mask radius, px
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const SMOOTHING = 0.10;    // lerp per frame (0.02 lazy … 0.5 snappy)
  const mouse  = { x: innerWidth / 2, y: innerHeight / 2 };
  const smooth = { x: innerWidth / 2, y: innerHeight / 2 };
  let el = document.querySelector('.layer-reveal');

  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  addEventListener('touchmove', e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }, { passive: true });

  function paint(x, y) {
    if (!el.isConnected) el = document.querySelector('.layer-reveal');
    const r = el.getBoundingClientRect();
    const cx = Math.round(x - r.left), cy = Math.round(y - r.top);
    const mask = `radial-gradient(circle ${SPOTLIGHT_R}px at ${cx}px ${cy}px,` +
      ` rgba(255,255,255,1) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.75) 60%,` +
      ` rgba(255,255,255,0.4) 75%, rgba(255,255,255,0.12) 88%, rgba(255,255,255,0) 100%)`;
    el.style.webkitMaskImage = mask; el.style.maskImage = mask;
    el.style.webkitMaskSize = '100% 100%'; el.style.maskSize = '100% 100%';
  }

  function frame() {
    const k = reduced.matches ? 1 : SMOOTHING;
    smooth.x += (mouse.x - smooth.x) * k;
    smooth.y += (mouse.y - smooth.y) * k;
    paint(smooth.x, smooth.y);
    requestAnimationFrame(frame);
  }

  paint(smooth.x, smooth.y);
  requestAnimationFrame(frame);
})();
