import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error('MAKEFUN_OUTPUT_DIR is required');

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'),
  'I lost the bounty. Good news: I have successfully automated the part where I disappoint you.',
  'utf8');
