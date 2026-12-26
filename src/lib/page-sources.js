// The Sources block at the bottom of the home, line and station pages: the sources behind what
// the page shows, and the facts on it that carry a ?. The page body has no ? and no source links.
// A group is { title, notes: [text], sources: [{ href, text, tip, date, on (the date as the data has it), mark }], marked: [{ text, mark }] }.
// A fact is { name, value, ids: its source ids, mark: its ? or null }.
import { D } from './data.js';
import { claimId, factLabel } from './factcheck.js';
import { collectIds, figureOf, fmtDate, hasSrc, pct, ptxt, started } from './format.js';
import { lineFacts, sections } from './line.js';
import { WORKS } from './station.js';

const idsOf = o => (hasSrc(o) ? o.sourceIds : []);
export const fact = (name, value, id, ids = []) => ({ name, value, ids, mark: factLabel(id) });

function source(id) {
  const r = D.references[id], date = fmtDate(r.date);
  // A source name that already carries the date does not need it again.
  return { href: r.url, text: r.source, tip: r.claim, date: r.source.includes(date) ? '' : date, on: r.date || '', mark: factLabel(claimId.ref(id), r) };
}

// Facts that share one value and one reason, such as five works all "Completed", read as one line.
function marked(facts) {
  const lines = new Map();
  for (const f of facts.filter(x => x.mark)) {
    const key = JSON.stringify([f.value, f.mark]);
    if (lines.has(key)) lines.get(key).names.push(f.name.toLowerCase());
    else lines.set(key, { names: [f.name], value: f.value, mark: f.mark });
  }
  return [...lines.values()].map(x => ({ text: x.names.join(', ') + (x.value ? ': ' + x.value : ''), mark: x.mark }));
}

// ids: the sources to list. They default to the sources of the facts.
export function group(title, facts, notes = [], ids = facts.flatMap(f => f.ids)) {
  return { title, notes: notes.filter(Boolean), sources: [...new Set(ids)].filter(id => D.references[id]).map(source), marked: marked(facts) };
}

// What both the station page and the line page's station panel show.
function stationFacts(L, s) {
  const c = s.completion;
  const detail = (name, key, value, ids = s.sourceIds || []) => value && fact(name, value, claimId.detail(L, s, key), ids);
  return { detail, facts: [
    pct(c) != null ? fact('Built', ptxt(c), claimId.completion(L, s), idsOf(c)) : started(s) && fact('Built', 'Work started', claimId.started(L, s), idsOf(s.started)),
    detail('Name', 'name', s.name), detail('City', 'city', s.city), detail('Status', 'status', s.status), detail('Structure', 'structure', s.structure),
    detail('Transfer to', 'interchanges', (s.interchanges || []).join(', ')),
    detail('Near', 'landmarks', s.landmarks && s.landmarks.places.join(', '), idsOf(s.landmarks)),
  ] };
}

export function panelSources(L, s) { return group(s.name, stationFacts(L, s).facts.filter(Boolean)); }

// The station page. The sources behind the figure come first, then every other source in the station's record.
export function stationSources(L, s) {
  const { detail, facts } = stationFacts(L, s);
  const works = Object.keys(WORKS).map(k => {
    const o = (s.components || {})[k], status = hasSrc(o) && (pct(o) != null ? ptxt(o) : o.status || '');
    return (status || (hasSrc(o) && o.note)) && fact(WORKS[k], status, claimId.component(L, s, k), o.sourceIds);
  });
  const all = [...facts, ...works, detail('Contractor', 'contractor', s.contractor), detail('Contract package', 'packageId', s.packageId), detail('Note', 'note', s.note)];
  return group(s.name, all.filter(Boolean), [], Object.keys(collectIds(s, collectIds(figureOf(s)))));
}

// The line page: one group for the whole line, then one for each section. A note names the fact it explains.
export function lineSources(L) {
  const whole = lineFacts(L);
  return [
    group('Whole line', whole.map(f => fact(f.label, f.val, f.id, idsOf(f.o))), whole.flatMap(f => f.notes.filter(Boolean).map(n => f.label + ': ' + n))),
    ...sections(L).map(x => group(x.S.name, [
      fact(x.status ? 'Status' : 'About this section', x.status, x.id, x.S.sourceIds || []),
      x.built && fact('Built', x.built.val, x.built.id, idsOf(x.S.completion)),
      x.opens && fact(x.opens.label, x.opens.val, x.opens.id, idsOf(x.S.targetOpening)),
    ].filter(Boolean), [x.S.note])),
  ].filter(g => g.notes.length || g.sources.length || g.marked.length);
}
