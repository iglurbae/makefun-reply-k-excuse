// Entry for make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
//
// The excuse: a real three-paragraph reply was written, honest and
// everything — then the phone died at 1%, and when it came back to life
// the only part of the sender it could resurrect was the K.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "I wrote you a real reply — all three paragraphs back, honest and everything — then my phone died at 1%, and when it came back to life the only part of me it could resurrect was the K.";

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
