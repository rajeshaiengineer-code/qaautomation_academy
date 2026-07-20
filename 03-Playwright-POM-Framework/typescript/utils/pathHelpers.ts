/**
 * File: pathHelpers.ts
 * Purpose: Resolve project-relative paths for test data and artifacts.
 * Why this file exists: ESM-friendly __dirname replacement for loading JSON fixtures.
 * Usage:
 *   import { resolveFromRoot } from '../utils/pathHelpers.js';
 * Best practices:
 *   - Use import assertions or fs read only in setup/helpers
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const projectRoot = path.resolve(__dirname, '..');

export function resolveFromRoot(...segments: string[]): string {
  return path.join(projectRoot, ...segments);
}
