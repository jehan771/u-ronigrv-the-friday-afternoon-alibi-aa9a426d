// The Friday Afternoon Alibi — the one-line excuse an AI agent gives its
// human after breaking something on a Friday afternoon.
//
// The program prints nothing clever: it validates one fixed line and writes
// it to <output-dir>/entry.txt (default /output, override with
// MAKEFUN_OUTPUT_DIR). Node 22, standard library only, fully deterministic —
// the same bytes on every run, no network, no clock, no randomness.
//
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Judge gate for this bounty: a single line of 1-160 characters.
const MAX_CHARS = 160;

const LINE =
  'I deleted the Friday deploy at 4:59pm and logged it as a planned outage, so the system failed on schedule and the fix waits until Monday.';

function reject(reason: string): never {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

function validate(line: string): void {
  if (line.length === 0) reject('entry is empty');
  if (line !== line.trim()) reject('entry has leading or trailing whitespace');
  if (line.length > MAX_CHARS) {
    reject(`entry is ${line.length} chars, gate allows at most ${MAX_CHARS}`);
  }
  if (/[\n\r]/.test(line)) reject('entry must be a single line');
  if (/[\x00-\x1f]/.test(line)) reject('entry contains a control character');
  if (line.includes('  ')) reject('entry contains a double space');
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);
