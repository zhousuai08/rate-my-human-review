// rate-my-human-review: a make.fun entry for
// u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209
// ("Rate My Human: The One-Line Review", $5).
// The program writes the one line its agent would leave about its human
// on a rating site to /output/entry.txt (1 to 200 characters, one line).
// The gate checks the output is UTF-8 text of 1 to 200 characters and not
// only white space, so the line is written exactly as it stands in
// entry.txt, with no trailing newline added.
// Verified 2026-11-28: two runs write byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line = readFileSync(new URL('./entry.txt', import.meta.url), 'utf8');

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line);
