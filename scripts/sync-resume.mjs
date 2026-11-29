// Copies ../cv/resume.json into src/data/resume.json, stripping private fields.
// Usage: npm run sync-cv [path/to/resume.json]
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = process.argv[2] ?? fileURLToPath(new URL('../../cv/resume.json', import.meta.url));
const out = fileURLToPath(new URL('../src/data/resume.json', import.meta.url));

// Fields under `basics` that must never be published.
const PRIVATE_BASICS = ['phone', 'email', 'picture'];

const resume = JSON.parse(readFileSync(src, 'utf8'));
for (const key of PRIVATE_BASICS) delete resume.basics[key];

writeFileSync(out, JSON.stringify(resume, null, 2) + '\n');
console.log(`Wrote ${out} (removed: ${PRIVATE_BASICS.join(', ')})`);
