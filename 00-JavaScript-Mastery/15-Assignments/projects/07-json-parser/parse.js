/**
 * File: parse.js
 * Purpose: Parse and summarize a JSON fixture file.
 * Usage: node parse.js
 */
import fs from 'fs/promises';

export function summarize(doc) {
  return {
    suite: doc.suite,
    caseCount: Array.isArray(doc.cases) ? doc.cases.length : 0,
  };
}

const raw = await fs.readFile(new URL('./sample.json', import.meta.url), 'utf8');
const doc = JSON.parse(raw);
console.log(summarize(doc));
