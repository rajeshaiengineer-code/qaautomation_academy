/**
 * File: frames-and-tabs.spec.js
 * Purpose: Demonstrate frameLocator() and new-tab handling on public practice pages.
 */
const { test, expect } = require('@playwright/test');

test('type inside an iframe editor', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe');
  const editorFrame = page.frameLocator('#mce_0_ifr');

  await editorFrame.locator('#tinymce').fill('Hello from Playwright');
  await expect(editorFrame.locator('#tinymce')).toContainText('Hello from Playwright');
});

test('open, assert, and close a new tab', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);
  await newPage.waitForLoadState();

  await expect(newPage).toHaveURL(/new/);
  await newPage.close();

  // Original page is still perfectly usable after the new tab closes.
  await expect(page.getByRole('link', { name: 'Click Here' })).toBeVisible();
});
