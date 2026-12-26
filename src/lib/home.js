// What the home page shows for each line. Every figure and date is read from the data as it is.
import { D } from './data.js';
import { asOfTxt, figureNote, figureOf, hasSrc, headerPhoto, headlines, text } from './format.js';
import { claimId } from './factcheck.js';
import { fact, group } from './page-sources.js';
import { photoFile } from './photos.js';

// One target date, or null when no source gives one. Once that part has opened, its note is left out.
const target = (L, key, label) => {
  const o = L[key];
  if (!text(o)) return null;
  return { label: o.label || label, date: o.date || o.text, note: /opened/i.test(o.label || '') ? '' : o.note, id: claimId.lineField(L, key) };
};

export const lines = D.lines.map(L => {
  const figures = headlines(L), photo = headerPhoto(L);
  const targets = [target(L, 'targetPartial', 'First part opens'), target(L, 'targetFull', 'Whole line opens')].filter(Boolean);
  const built = figures.map(H => ({ txt: H.txt, part: H.seg ? H.seg.name : '', when: asOfTxt(H.o), note: figureNote(H.o), id: claimId.headline(L, H) }));
  // Everything the page shows for this line, so its group at the bottom lists all the sources behind it.
  const shown = [L.targetPartial, L.targetFull, ...figures.map(H => H.o), ...L.stations.map(figureOf)];
  return {
    L, targets, built,
    sources: group(L.name, [...targets.map(t => fact(t.label, t.date, t.id)), ...built.map(b => fact(b.part ? 'Built, ' + b.part : 'Built', b.txt, b.id))],
      [], shown.filter(hasSrc).flatMap(o => o.sourceIds)),
    photo: photo && { ...photo, file: photoFile(photo.p) },
  };
});
