/** Example project matrix — copy snippets into playwright.config.js */
module.exports = {
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.js/ },
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
      dependencies: ['setup'],
    },
    {
      name: 'api',
      testMatch: /.*api.*\.spec\.js/,
      use: { baseURL: 'https://reqres.in/api' },
    },
  ],
};
