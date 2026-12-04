// Entry for make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
//
// The excuse: a three-paragraph heart-pour deserves a considered reply,
// but it arrived at the exact moment a gas-station taquito occupied one
// hand — so the greasy thumb's entire emotional range collapsed to the
// one letter it could commit to.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "I read your three paragraphs with a gas-station taquito in one hand, and K was the only letter my greasy thumb could commit to.";

// The bounty gate: one line, 1–280 characters. Also reject leading or
// trailing whitespace and any carriage return — the entry is one excuse on
// one line, exactly as written.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside 1..280`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error('entry must be a single line');
  }
  if (text !== text.trim()) {
    throw new Error('entry must not have leading or trailing whitespace');
  }
}

checkGate(ENTRY);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
