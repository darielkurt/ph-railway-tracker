// The rows of the news, sources and videos pages, in one shape so the three pages share one list.
// Each list is { topics: [[id, label]] for the filter, groups: [{ name, items }] }, newest first. An item is
// { href, title, by, date, when (the date as its row shows it), lines[], topic, label (its ? or null),
//   unconfirmed (the check could not confirm it, with or without a ?), note (searched),
//   length, tip and stations[] (videos only) }.
import { D, videoUrl } from './data.js';
import { collectIds, fmtDate, videoLength } from './format.js';
import { newsLabel, factLabel, unconfirmed, claimId } from './factcheck.js';

const NO_DATE = 'No date reported';
const newestFirst = (a, b) => String(b.date || '').localeCompare(String(a.date || ''));

// Grouped by year. A row leaves out the year, because the heading above it has it.
function byYear(items) {
  const years = new Map();
  items.forEach(it => {
    const year = String(it.date || '').slice(0, 4), date = fmtDate(it.date);
    if (!years.has(year)) years.set(year, { name: year || NO_DATE, items: [] });
    years.get(year).items.push({ ...it, when: date === year ? '' : date.replace(/,? \d{4}$/, '') });
  });
  return [...years.values()];
}

export const news = {
  topics: D.news.categories.map(c => [c.id, c.label]),
  groups: byYear(D.news.items.map(i => ({
    href: i.url, title: i.title || i.summary, note: i.title && i.summary, by: i.source, date: i.date, lines: i.lines, topic: i.category, label: newsLabel(i),
    unconfirmed: i.ref ? unconfirmed(claimId.ref(i.ref)) : !!i.unchecked,
  }))),
};

export const videos = {
  topics: Object.entries(D.videos.topics),
  groups: byYear(D.videos.items.map(v => ({
    href: videoUrl(v.id), title: v.title, tip: v.caption, note: v.caption, by: D.videos.channels[v.channel].name, date: v.date, lines: v.lines, topic: v.topic,
    label: factLabel(claimId.video(v.id)), unconfirmed: unconfirmed(claimId.video(v.id)), length: videoLength(v.seconds), stations: D.lines.flatMap(L => L.stations).filter(s => v.stations.includes(s.id)).map(s => s.name),
  }))),
};

// The lines that cite each source. A source no figure points to belongs to the line whose data file it is in,
// as src/data/index.js has it for the news page.
const citedBy = {};
D.lines.forEach(L => Object.keys(collectIds(L)).forEach(id => { (citedBy[id] ||= []).push(L.id); }));
const linesOf = id => citedBy[id] || D.lines.filter(L => L.id.split('-')[0] === id.split('-')[0]).map(L => L.id);

// Reference types as readers see them, in page order.
const KINDS = { 'Official report': 'Official reports', 'News article': 'News articles', 'Contractor or drone update': 'Contractor and drone updates', Reference: 'Reference pages' };
const kindId = type => type.toLowerCase().split(' ')[0];
const cited = [];
Object.entries(D.references).forEach(([id, r]) => {
  // The same page used for the same fact on two lines is one row.
  const same = cited.find(s => s.href === r.url && s.title === r.claim);
  if (same) { same.lines = [...new Set([...same.lines, ...linesOf(id)])]; return; }
  cited.push({ href: r.url, title: r.claim, by: r.source, date: r.date, when: fmtDate(r.date) || NO_DATE, lines: linesOf(id), topic: kindId(r.type), label: factLabel(claimId.ref(id), r), unconfirmed: unconfirmed(claimId.ref(id)) });
});
cited.sort(newestFirst);
const kinds = Object.entries(KINDS).map(([type, name]) => ({ id: kindId(type), name, items: cited.filter(s => s.topic === kindId(type)) })).filter(k => k.items.length);
export const sources = { topics: kinds.map(k => [k.id, k.name]), groups: kinds };
