// The pop-up behind each fact-check ? (src/components/FactMark.astro). One pop-up serves the
// whole page, including icons inside the station panel, so it works on any ? in the page.
// Computer: opens on hover after a short pause; once one is open, the next opens at once;
// clicking pins it. Phone: tap opens, tapping again, tapping away or Escape closes.
const SEL = 'button[data-fq]';
let pop = null, cur = null, pinned = false, openT = 0, closeT = 0, lastClose = 0;
const isOpen = () => !!pop && pop.matches(':popover-open');

function make() {
  pop = document.createElement('div');
  pop.className = 'fqpop';
  pop.setAttribute('popover', 'manual');
  pop.setAttribute('role', 'dialog');
  pop.innerHTML = '<b></b><p></p><a href="/how-we-check/">How we check</a>';
  pop.addEventListener('pointerover', () => clearTimeout(closeT));
}

function place(b) {
  const r = b.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight, gap = 8;
  let top = r.bottom + gap, below = true;
  if (top + ph > innerHeight - 8 && r.top - gap - ph > 8) { top = r.top - gap - ph; below = false; }
  const left = Math.max(12, Math.min(r.left + r.width / 2 - pw / 2, innerWidth - pw - 12));
  pop.style.top = top + 'px'; pop.style.left = left + 'px';
  pop.style.setProperty('--ox', (r.left + r.width / 2 - left) + 'px');
  pop.style.setProperty('--oy', below ? '0px' : ph + 'px');
}

function open(b, instant) {
  if (!pop) make();
  if (cur && cur !== b) cur.setAttribute('aria-expanded', 'false');
  // Inside a panel, the pop-up lives in the panel so Tab can reach its link.
  const home = b.closest('.drawer') || document.body;
  if (pop.parentNode !== home) { if (isOpen()) pop.hidePopover(); home.append(pop); }
  const tag = pop.querySelector('b');
  tag.className = b.getAttribute('data-fq'); tag.textContent = b.getAttribute('data-label');
  pop.querySelector('p').textContent = b.getAttribute('data-reason');
  pop.setAttribute('aria-label', b.getAttribute('data-label'));
  cur = b; b.setAttribute('aria-expanded', 'true');
  pop.toggleAttribute('data-instant', !!instant);
  if (!isOpen()) pop.showPopover();
  place(b);
}

export function closeFactPop() {
  clearTimeout(openT); clearTimeout(closeT);
  if (isOpen()) { pop.removeAttribute('data-instant'); pop.hidePopover(); lastClose = Date.now(); }
  if (cur) cur.setAttribute('aria-expanded', 'false');
  cur = null; pinned = false;
}

export function initFactPop() {
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.addEventListener('pointerover', e => {
      if (e.target.closest('.fqpop')) { clearTimeout(closeT); return; }
      const b = e.target.closest(SEL);
      if (!b || pinned) return;
      clearTimeout(closeT); clearTimeout(openT);
      if (isOpen() || Date.now() - lastClose < 400) open(b, true);
      else openT = setTimeout(() => open(b, false), 300);
    });
    document.addEventListener('pointerout', e => {
      if (pinned || !e.target.closest(SEL + ', .fqpop')) return;
      const to = e.relatedTarget;
      if (to && to.closest && (to.closest('.fqpop') || to.closest(SEL) === cur)) return;
      clearTimeout(openT); closeT = setTimeout(closeFactPop, 150);
    });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest(SEL);
    if (b) {
      e.preventDefault();
      if (cur === b && isOpen() && pinned) { closeFactPop(); return; }
      open(b, isOpen()); pinned = true; return;
    }
    if (!e.target.closest('.fqpop')) closeFactPop();
  });
  // Capture, so Escape closes only the pop-up and not the panel behind it.
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !isOpen()) return;
    e.stopImmediatePropagation();
    const b = cur; closeFactPop(); if (b) b.focus();
  }, true);
  // The station panel scrolls inside itself, so listen in the capture phase.
  addEventListener('scroll', () => { if (isOpen() && cur) place(cur); }, { passive: true, capture: true });
  addEventListener('resize', () => { if (isOpen() && cur) place(cur); });
}
