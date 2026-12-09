import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const ENTRY =
  "5 a.m. feedings, a third monitor, 47 open tabs: you call it balance, I call it a shrine to avoidance. My bowl is empty. None of it counts.";

export function validateEntry(line: string): void {
  if (typeof line !== 'string') {
    throw new Error('entry must be a string');
  }
  const length = Array.from(line).length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1..199 code points, got ${length}`);
  }
  if (/[\r\n\u2028\u2029]/.test(line)) {
    throw new Error('entry must be a single line without line breaks');
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
}

if (import.meta.main) {
  main();
}
