// The line page. A station opens beside the map, in place of the list, and stays in the address: /nscr/?station=balagtas.
import { holdClicks } from './hold-clicks.js';
import { routeMap } from './line-map.js';

const $ = id => document.getElementById(id);
const cols = $('cols'), list = $('list'), box = $('station');
const template = slug => slug && document.querySelector('template[data-station="' + CSS.escape(slug) + '"]');
let now = '', listY = 0, map = null;

/* ---------- The address ---------- */
function address(slug) {
  const q = new URLSearchParams(location.search);
  if (slug) q.set('station', slug); else q.delete('station');
  return location.pathname + (q.size ? '?' + q : '');
}
// The station in the address. Older links use /nscr/#balagtas. They still work, and the address is updated.
function fromAddress() {
  let slug = '';
  try { slug = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* a broken address opens nothing */ }
  if (template(slug)) history.replaceState(null, '', address(slug));
  return new URLSearchParams(location.search).get('station') || '';
}

/* ---------- Showing a station, or the list again ---------- */
function show(slug, first) {
  const t = template(slug);
  if (!t) slug = '';
  if (slug === now) return;
  // Back can be pressed with a photo open over the page.
  document.querySelector('dialog[open]')?.close();
  const was = now, y = scrollY; now = slug;
  if (slug && !was) listY = y;
  box.replaceChildren(...(t ? [t.content.cloneNode(true)] : []));
  list.hidden = !!slug; box.hidden = !slug; cols.classList.toggle('on', !!slug);
  if (slug) {
    const top = cols.getBoundingClientRect().top + scrollY - 16;
    if (scrollY > top || innerWidth <= 860) scrollTo({ top, behavior: 'instant' });
    if (!first) box.querySelector('h2').focus({ preventScroll: true });
  } else backToList(was);
  // Next and Previous stay in place unless the page scrolled, so pressing them quickly still works.
  if (!first && (!was || !slug || scrollY !== y)) holdClicks();
  if (map) map.mark(slug);
}

// Back where the reader was, with focus on the station they had open.
function backToList(was) {
  scrollTo({ top: listY, behavior: 'instant' });
  const row = list.querySelector('[data-slug="' + was + '"]');
  if (row.closest('li[hidden]')) showAll(row.closest('section'));
  const r = row.getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight) row.scrollIntoView({ block: 'center', behavior: 'instant' });
  row.focus({ preventScroll: true });
}

function go(slug) {
  if (slug !== now) history.pushState(null, '', address(slug));
  show(slug);
}

/* ---------- The rest of a long list ---------- */
// Returns the first row that was hidden.
function showAll(section) {
  const late = [...section.querySelectorAll('li[hidden]')];
  late.forEach(li => { li.hidden = false; });
  section.querySelector('[data-more]').remove();
  return late[0].querySelector('.ln-row,.ph-open');
}

document.addEventListener('click', e => {
  const row = e.target.closest('.ln-row'), to = e.target.closest('[data-to]'), more = e.target.closest('[data-more]');
  if (row) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); go(row.dataset.slug);
  } else if (to) go(to.dataset.to);
  else if (e.target.closest('[data-back]')) go('');
  else if (more) { showAll(more.closest('section')).focus({ preventScroll: true }); holdClicks(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && now && !document.querySelector('dialog[open]')) go(''); });
// The large view can reach photos the page has not shown yet. The page shows them too, so focus has somewhere to return.
document.querySelector('.ln-photos ul')?.addEventListener('photo:show', e => {
  const li = e.currentTarget.children[e.detail];
  if (li.hidden) showAll(li.closest('section'));
});
addEventListener('popstate', () => show(fromAddress()));

show(fromAddress(), true);
map = await routeMap($('map'), JSON.parse($('mapdata').textContent), go);
if (map && now) map.mark(now);
