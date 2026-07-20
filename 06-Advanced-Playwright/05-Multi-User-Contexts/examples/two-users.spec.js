const { test, expect } = require('@playwright/test');

test('two isolated contexts', async ({ browser }) => {
  const ctxA = await browser.newContext();
  const ctxB = await browser.newContext();
  const pageA = await ctxA.newPage();
  const pageB = await ctxB.newPage();

  await pageA.goto('https://example.com');
  await pageB.goto('https://example.org');
  expect(pageA.url()).not.toBe(pageB.url());

  await ctxA.close();
  await ctxB.close();
});
