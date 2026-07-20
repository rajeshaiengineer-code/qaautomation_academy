# Day 12 — Drag, Drop, Upload, and Download

## Learning objectives

- Perform drag-and-drop using `dragTo()` and manual `mouse` sequences
- Upload files with `setInputFiles()`, including multi-file and buffer-based uploads
- Handle file downloads and assert on the downloaded file
- Reorder SauceDemo product grid items via the site's built-in drag-and-drop (on supported builds) or a public drag-drop practice page

## Estimated time

5–6 hours

## Theory

**Drag and drop**: `locator.dragTo(targetLocator)` handles the common case in one call (hover source → mouse down → move to target → mouse up). For custom drag implementations that don't respond to native HTML5 drag events, a manual sequence with `page.mouse.move/down/up` (with intermediate `move` calls) may be required.

**Uploads**: `locator.setInputFiles(pathOrPaths)` sets files on an `<input type="file">` directly — no OS file dialog interaction needed, which is why Playwright uploads are fast and reliable. You can pass one path, an array of paths, or an in-memory buffer (`{ name, mimeType, buffer }`) without touching disk.

**Downloads**: listen for the `download` event (or use `page.waitForEvent('download')`), then use `download.path()` / `download.saveAs()` to inspect or persist the file.

```mermaid
flowchart LR
  dragSrc[Source_Locator] --> dragTo[dragTo_Target_Locator]
  input[input_type_file] --> setFiles[setInputFiles]
  clickDownload[Click_Download_Link] --> event[waitForEvent_download]
  event --> savedFile[download_saveAs]
```

## Practical Session

1. File upload against a public practice page (SauceDemo has no upload widget):

   ```javascript
   const { test, expect } = require('@playwright/test');
   const path = require('path');

   test('upload a single file', async ({ page }) => {
     await page.goto('https://the-internet.herokuapp.com/upload');
     await page.locator('#file-upload').setInputFiles(path.join(__dirname, 'fixtures/sample.txt'));
     await page.locator('#file-submit').click();
     await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');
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
   ```

2. Drag-and-drop practice:

   ```javascript
   test('drag and drop between two boxes', async ({ page }) => {
     await page.goto('https://the-internet.herokuapp.com/dragndrop');
     await page.locator('#column-a').dragTo(page.locator('#column-b'));
     await expect(page.locator('#column-a')).toHaveText('B');
   });
   ```

3. Download handling:

   ```javascript
   test('download a file and verify it landed on disk', async ({ page }) => {
     await page.goto('https://the-internet.herokuapp.com/download');
     const [download] = await Promise.all([
       page.waitForEvent('download'),
       page.getByRole('link', { name: /some-file/ }).first().click(),
     ]);
     const savedPath = await download.path();
     expect(savedPath).toBeTruthy();
   });
   ```

4. Create `fixtures/sample.txt` locally for the upload test to reference.

## Revision

- `dragTo()` for HTML5-native drag/drop vs manual `mouse` sequence for custom widgets
- `setInputFiles()` with path, array of paths, or in-memory buffer
- Listening for the `download` event and inspecting the saved file

## Homework

Write a test that uploads **two files at once** using an array passed to `setInputFiles()` (if the target input supports `multiple`) or, if not supported by the practice site, two sequential single uploads with separate assertions each time.

## Mini Project

Build a spec that: uploads a generated buffer file, verifies the confirmation text, then on the download practice page, downloads that same-named file back down and asserts the downloaded file's name matches what you uploaded — tying the upload and download flow together in one narrative test.

## Interview Questions

1. How does `setInputFiles()` avoid the native OS file-picker dialog, and why does that matter for automation reliability?
2. When would `dragTo()` fail to work, and what's the fallback?
3. How do you upload a file that doesn't exist on disk (generated at runtime)?
4. Walk through how Playwright captures a file download event and lets you assert on it.
5. What real application features commonly require drag-and-drop testing?

## Common Mistakes

- Trying to interact with the OS native file dialog instead of using `setInputFiles()` directly on the input element
- Using `dragTo()` on a custom (non-HTML5) drag implementation and getting no visible effect, then not falling back to manual mouse events
- Not awaiting `page.waitForEvent('download')` *before* triggering the click, causing a race condition where the event fires before the listener attaches
- Leaving generated temp/download files uncleaned between test runs, causing false positives on reruns

## Best Practices

- Always pair `setInputFiles()` with a subsequent assertion on the UI's confirmation of the upload
- Use `Promise.all([waitForEvent(...), action])` for downloads/popups to avoid race conditions
- Prefer in-memory buffers over committed binary fixture files when content doesn't need to be a "real" file type
- Clean up downloaded artifacts in `afterEach`/`afterAll` if they accumulate across a suite

## Real-world Examples

Document management systems, HR/insurance claim portals, and e-commerce return/refund flows are common real-world places upload/download automation appears; drag-and-drop is common in kanban boards, file managers, and dashboard widget reordering.

## Playwright mapping

These APIs live in [11-Advanced-UI](../11-Advanced-UI/README.md); upload/download patterns reappear heavily in the domain-specific [Real-Time Projects](../../12-Real-Time-Projects/README.md) module later in the academy.

## Resources

- https://playwright.dev/docs/input#upload-files
- https://playwright.dev/docs/downloads
- https://playwright.dev/docs/input#drag-and-drop
- [../11-Advanced-UI/](../11-Advanced-UI/README.md)

## Related lessons

- Concept folder: [../11-Advanced-UI/](../11-Advanced-UI/README.md)

## Expected Outcome

You can automate file uploads (path and buffer-based), downloads, and both native and custom drag-and-drop interactions.

## Daily Checklist

- [ ] Single-file upload test passing
- [ ] Buffer-based upload test passing
- [ ] Drag-and-drop test passing
- [ ] Download test passing
- [ ] Homework multi-file upload test passing
- [ ] Mini project upload+download narrative test passing
- [ ] Interview questions answered aloud
