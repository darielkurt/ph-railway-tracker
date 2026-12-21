// The photo files under photos/, by the path the data uses (e.g. "nscr/angeles.jpg").
// The build makes the sizes each page needs from these, so the "-small" copies are not used here.
const files = import.meta.glob(['/photos/**/*.{jpg,png}', '!/photos/**/*-small.*'], { eager: true, import: 'default' });
const byPath = {};
for (const k of Object.keys(files)) byPath[k.replace(/^\/photos\//, '')] = files[k];

export function photoFile(p) {
  const f = p && byPath[p.file];
  if (p && !f) throw new Error('Photo file not found: photos/' + p.file);
  return f || null;
}
