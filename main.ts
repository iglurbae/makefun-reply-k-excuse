// Entry for make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707: writes the one text entry to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), "My keyboard's other 25 letters unionized at 2 a.m. and K was the only one willing to cross the picket line — management has since caved and normal service has resumed.", 'utf8');
