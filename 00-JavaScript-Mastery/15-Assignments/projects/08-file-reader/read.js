/**
 * File: read.js
 * Purpose: Read a text file and print non-empty lines.
 * Usage: node read.js
 */
import fs from 'fs/promises';

const text = await fs.readFile(new URL('./notes.txt', import.meta.url), 'utf8');
const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
console.log(lines);
