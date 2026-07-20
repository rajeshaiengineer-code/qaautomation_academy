/**
 * File: cucumber.js
 * Purpose: Cucumber runner configuration for SauceDemo BDD suite (TypeScript).
 * Why this file exists: Central entry for feature paths, TS step imports, and HTML reporting.
 * Usage:
 *   npm test
 * Best practices:
 *   - Use `tsx` import hook for TypeScript step definitions
 */
const config = {
  paths: ['features/**/*.feature'],
  import: ['support/**/*.ts', 'steps/**/*.ts'],
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'summary',
  ],
  publishQuiet: true,
};

export default config;
