/**
 * File: cucumber.js
 * Purpose: Cucumber runner configuration for SauceDemo BDD suite.
 * Why this file exists: Central entry for feature paths, step imports, and HTML reporting.
 * Usage:
 *   npm test
 *   npm run test:smoke
 * Best practices:
 *   - Keep step definitions thin; delegate to page objects
 *   - Tag scenarios intentionally (@smoke, @checkout)
 */
const config = {
  paths: ['features/**/*.feature'],
  import: ['support/**/*.js', 'steps/**/*.js'],
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'summary',
  ],
  publishQuiet: true,
};

export default config;
