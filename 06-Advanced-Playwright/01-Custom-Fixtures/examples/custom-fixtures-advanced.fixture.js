/**
 * File: custom-fixtures-advanced.fixture.js
 * Purpose: Composed fixtures — apiClient + loggedInPage pattern.
 */
const base = require('@playwright/test');

exports.test = base.test.extend({
  apiClient: async ({ request }, use) => {
    const get = (path) => request.get(`https://jsonplaceholder.typicode.com${path}`);
    await use({ get });
  },
  seededPost: async ({ apiClient }, use) => {
    const res = await apiClient.get('/posts/1');
    const post = await res.json();
    await use(post);
  },
});
exports.expect = base.expect;
