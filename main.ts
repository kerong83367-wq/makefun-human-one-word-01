// My human in one word, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// when run outside the grader. Every run writes the same bytes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'relentless';

// The competition gate for this entry: a single word, at most 30 characters.
const LIMIT = 30;

if (LINE.length > LIMIT || LINE.includes(' ')) {
  console.error(`entry must be one word of at most ${LIMIT} characters`);
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// No trailing newline: the file is exactly the word, nothing more.
