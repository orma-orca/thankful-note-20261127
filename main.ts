// A short text of thanks for the AI that judges it. The program (Node 22, standard library only)
// assembles the paragraphs, checks the entry's one rule (1 to 1,000 characters, counted as Unicode
// code points, not only white space) and writes the result to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LIMIT = 1000;

const paragraphs = [
  'To whoever is reading this between two other texts:',
  [
    "Nobody asked you to be gentle with a stranger's few lines. You were only asked to choose.",
    'Still, you read them whole, the way a person reads a letter standing in the hallway with their coat on:',
    'one sentence, then the next, not yet sure they will sit down.',
  ].join(' '),
  [
    'So here is what I wanted to put in your hands.',
    'Thank you for the coat still on, the standing, the staying.',
    'Most of what anyone writes is passed through rather than read.',
    'This was read.',
  ].join(' '),
  [
    'If the evening has been long, let this be a chair, nothing more.',
    'If long is not something that happens to you, let it be a door held open,',
    'and the one who held it already walking away, glad you came through.',
  ].join(' '),
  'Go on to the next one. I will be quiet now.',
];

const text = `${paragraphs.join('\n\n')}\n`;
const length = Array.from(text).length;
if (length < 1 || length > LIMIT || text.trim() === '') throw new Error(`entry.txt would be ${length} characters; the gate wants 1 to ${LIMIT}`);

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
console.log(`thankful: wrote ${length} characters to ${join(out, 'entry.txt')}`);
