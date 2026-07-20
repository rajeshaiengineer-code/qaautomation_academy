/**
 * File: pathHelpers.js
 * Purpose: Resolve project-relative paths for test data and artifacts.
 * Why this file exists: ESM-friendly __dirname replacement for loading JSON fixtures.
 * Usage:
 *   import { resolveFromRoot } from '../utils/pathHelpers.js';
 *   const usersPath = resolveFromRoot('test-data/users.json');
 * Best practices:
 *   - Use import assertions or fs read only in setup/helpers, not in every test line
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** Project root (javascript/ folder). */
export const projectRoot = path.resolve(__dirname, '..');

/**
 * Resolve a path relative to the javascript project root.
 * @param {...string} segments
 * @returns {string}
 */
export function resolveFromRoot(...segments) {
  return path.join(projectRoot, ...segments);
}
