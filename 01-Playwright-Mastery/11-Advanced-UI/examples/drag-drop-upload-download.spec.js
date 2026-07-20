/**
 * File: drag-drop-upload-download.spec.js
 * Purpose: Demonstrate dragTo(), setInputFiles() with a buffer, and download handling.
 */
const { test, expect } = require('@playwright/test');

test('drag and drop between two boxes', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dragndrop');
  await page.locator('#column-a').dragTo(page.locator('#column-b'));

  await expect(page.locator('#column-a')).toHaveText('B');
});

test('upload an in-memory buffer without touching disk', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  await page.locator('#file-upload').setInputFiles({
    name: 'generated.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Created at runtime by Playwright'),
  });
  await page.locator('#file-submit').click();

  await expect(page.locator('#uploaded-files')).toHaveText('generated.txt');
});

test('download a file and verify it saved to disk', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/download');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('a[href$=".png"], a[href$=".txt"], a[href$=".jpg"]').first().click(),
  ]);

  const savedPath = await download.path();
  expect(savedPath).toBeTruthy();
});
