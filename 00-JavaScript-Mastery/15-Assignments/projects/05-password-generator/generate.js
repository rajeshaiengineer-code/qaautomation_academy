/**
 * File: generate.js
 * Purpose: Generate random passwords for test users.
 * Usage: node generate.js 16
 */
const ALPHA = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';

export function generatePassword(length = 12) {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += ALPHA[Math.floor(Math.random() * ALPHA.length)];
  }
  return out;
}

const len = Number(process.argv[2] || 12);
console.log(generatePassword(len));
