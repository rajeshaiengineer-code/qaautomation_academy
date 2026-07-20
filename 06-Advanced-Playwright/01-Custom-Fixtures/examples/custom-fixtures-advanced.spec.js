const { test, expect } = require('./custom-fixtures-advanced.fixture');

test('use seededPost fixture', async ({ seededPost }) => {
  expect(seededPost.id).toBe(1);
  expect(seededPost.title).toBeTruthy();
});
