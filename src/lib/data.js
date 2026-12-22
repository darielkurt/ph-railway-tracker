// The tracker's data, loaded and checked once per build by src/data/index.js.
// Restart `npm run dev` after editing a data file.
// Every CommonJS file the pages need is loaded here, so no page needs createRequire.
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.join(process.cwd(), 'package.json'));
export const D = require('./src/data/index.js').load();
// The fact-check ledger, written only by `node factcheck-tools.js record`.
export const LEDGER = require('./src/data/factcheck.json');
// The approved publishers, the same list factcheck-tools.js checks sources against.
export const { publishers } = require('./src/data/news.js');
// Sites that can confirm only the FAQ's general "how it works" claims.
export const { generalPublishers } = require('./src/data/faq.js');
// YouTube addresses for the videos, and the channels they may come from.
export const { videoUrl, channels } = require('./src/data/videos.js');
// Claim ids and the labels readers see, shared with factcheck-tools.js.
export const { claimId, LABELS } = require('./src/lib/claim-ids.js');

export function lineById(id) { return D.lines.find(l => l.id === id) || null; }
