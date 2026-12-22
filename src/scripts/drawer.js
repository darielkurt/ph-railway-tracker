// The slide-in panels: station details on a line page, and the sources behind a figure.
import { closeFactPop } from './factpop.js';
const $ = id => document.getElementById(id);
const IDS = ['inspector', 'refs'];
let lastFocus = null, onClose = null;

// Pages already fetched, so a second look at a station is instant.
const docs = new Map();
export function fetchDoc(url) {
  if (!docs.has(url)) {
    docs.set(url, fetch(url).then(r => {
      if (!r.ok) throw new Error('Could not load ' + url);
      return r.text();
    }).then(t => new DOMParser().parseFromString(t, 'text/html')).catch(e => { docs.delete(url); throw e; }));
  }
  return docs.get(url);
}

function el(tag, attrs, kids) {
  const n = document.createElement(tag);
  Object.keys(attrs || {}).forEach(k => n.setAttribute(k, attrs[k]));
  (kids || []).forEach(k => n.append(k));
  return n;
}

// o: { title, titleId, sub (each text or a node), closeLabel, body (a node), from (where focus returns), closed (callback) }
export function openDrawer(id, o) {
  closeFactPop();
  IDS.forEach(d => { if (d !== id) $(d).classList.remove('on'); });
  if (onClose && o.closed !== onClose) { const f = onClose; onClose = null; f(); }
  if (o.from !== undefined) lastFocus = o.from;
  const x = el('button', { class: 'x', type: 'button', 'aria-label': o.closeLabel || 'Close' }, ['×']);
  x.addEventListener('click', closeDrawers);
  const head = el('div', { class: 'd-head' }, [el('div', {}, [el('h3', { id: o.titleId }, [o.title]), el('p', {}, [o.sub || ''])]), x]);
  const d = $(id);
  d.replaceChildren(head, o.body);
  d.classList.add('on'); $('scrim').classList.add('on');
  document.body.classList.add('locked');
  onClose = o.closed || null;
  d.focus();
}

export function closeDrawers() {
  if (!document.querySelector('.drawer.on')) return;
  closeFactPop();
  IDS.forEach(d => $(d).classList.remove('on'));
  $('scrim').classList.remove('on'); document.body.classList.remove('locked');
  if (onClose) { const f = onClose; onClose = null; f(); }
  if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus();
}

// "N sources" links open just those sources, read from the sources page.
// The panel opens at once with a loading line. The list is shown, or the link followed,
// only if the reader is still waiting on this request.
let asked = 0;
const sourcesClosed = () => { asked++; };
async function openSources(link) {
  const ids = link.getAttribute('data-src').split(',');
  const mine = ++asked;
  const o = { title: 'Sources for this figure', titleId: 'refsTitle', sub: ids.length + ' sources.', closeLabel: 'Close sources', closed: sourcesClosed };
  openDrawer('refs', { ...o, body: el('div', { class: 'd-body' }, [el('p', { class: 'd-load' }, ['Loading sources'])]), from: link });
  let doc;
  try { doc = await fetchDoc('/sources/'); }
  catch (e) { if (mine === asked) location.href = link.href; return; }
  if (mine !== asked) return;
  const list = el('ul', { class: 'reflist' });
  ids.forEach(id => {
    const li = [...doc.querySelectorAll('li[data-ref]')].find(x => x.getAttribute('data-ref') === id);
    if (li) list.append(document.importNode(li, true));
  });
  openDrawer('refs', { ...o, body: el('div', { class: 'd-body' }, [list]) });
}

export function initDrawers() {
  $('scrim').addEventListener('click', closeDrawers);
  document.addEventListener('keydown', e => {
    // The large photo view can sit on top of a drawer. Its keys are its own.
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') return closeDrawers();
    if (e.key !== 'Tab') return;
    // Keep Tab inside the open drawer.
    const d = document.querySelector('.drawer.on'); if (!d) return;
    const f = [...d.querySelectorAll('a[href],button,select,[tabindex="0"]')]; if (!f.length) return;
    const a = document.activeElement, first = f[0], last = f[f.length - 1];
    if (!d.contains(a) || a === d) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
    else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('a[data-src]'); if (!b) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    openSources(b);
  });
}
