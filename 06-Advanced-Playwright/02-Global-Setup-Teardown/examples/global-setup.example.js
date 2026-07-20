/**
 * File: global-setup.example.js
 * Purpose: One-time auth / env validation before test run.
 */
module.exports = async () => {
  if (!process.env.BASE_URL) {
    console.warn('BASE_URL not set — using default https://www.saucedemo.com');
  }
  // Example: write token file for projects
  // fs.writeFileSync('.auth/token.json', JSON.stringify({ token: '...' }));
};
