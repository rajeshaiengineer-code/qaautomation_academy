/**
 * File: env-and-fs.js
 * Purpose: Read env + write a tiny artifact file.
 * Usage: BASE_URL=https://example.com node env-and-fs.js
 */
import fs from 'fs/promises';

const baseUrl = process.env.BASE_URL || 'https://www.saucedemo.com';
const line = `baseUrl=${baseUrl}\ngeneratedAt=${new Date().toISOString()}\n`;
await fs.writeFile(new URL('./env-report.txt', import.meta.url), line, 'utf8');
console.log('Wrote env-report.txt for', baseUrl);
