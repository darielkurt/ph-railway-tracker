// The tracker's data, loaded and checked once per build by src/data/index.js.
// Restart `npm run dev` after editing a data file.
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.join(process.cwd(), 'package.json'));
export const D = require('./src/data/index.js').load();

export function lineById(id) { return D.lines.find(l => l.id === id) || null; }
