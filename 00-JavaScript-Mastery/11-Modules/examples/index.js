/**
 * File: index.js
 * Purpose: Import local ESM module.
 * Usage: node index.js  (run inside this folder; may need "type": "module" in nearest package)
 */
import { titleCase } from './utils.js';
console.log(titleCase('sauce demo'));
