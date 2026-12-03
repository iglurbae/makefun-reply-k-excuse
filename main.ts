// Entry for make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
//
// The excuse: "k" is never the first draft. It is what survives after the
// honest four-paragraph reply gets read back, judged too earnest to send,
// and deleted down to the one character that carries no evidence.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "I typed a four-paragraph reply, read it back, panicked at how much I cared, and deleted it down to the one letter that couldn't be screenshotted against me.";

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
