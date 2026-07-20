# Drag, Drop, Upload, and Download

## What

`locator.dragTo()` for HTML5 drag-and-drop, `locator.setInputFiles()` for file uploads (path or in-memory buffer), and the `download` event for handling file downloads.

## Why

These are common, distinct interaction patterns that don't fit the standard `click()`/`fill()` model: drag-and-drop moves an element, uploads set files on an input without a native OS dialog, and downloads produce a file artifact outside the page's DOM.

## When

Use `dragTo()` for HTML5-native drag/drop widgets. Use `setInputFiles()` for any `<input type="file">`. Listen for `download` events any time an action produces a downloadable file.

## Where

Used from [Day 12](../01-Roadmap/Day-12-Drag-Drop-Upload-and-Download.md) onward; common in document management, e-commerce, and dashboard-reordering features across real-time projects later in the academy.

## Advantages

- `setInputFiles()` bypasses the native OS file dialog entirely — fast and script-friendly
- In-memory buffers avoid needing committed binary fixture files
- Download events give direct, scriptable access to the resulting file

## Disadvantages

- `dragTo()` only works for native HTML5 drag/drop; custom (JS-driven, non-HTML5) implementations may need manual `mouse` sequences
- Downloaded files accumulate on disk if not cleaned up between runs

## Syntax

```javascript
await source.dragTo(target);

await page.locator('#file-upload').setInputFiles('path/to/file.txt');
await page.locator('#file-upload').setInputFiles(['a.txt', 'b.txt']);
await page.locator('#file-upload').setInputFiles({
  name: 'generated.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('created at runtime'),
});

const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('link', { name: 'Download' }).click(),
]);
const savedPath = await download.path();
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('drag and drop between two boxes', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dragndrop');
  await page.locator('#column-a').dragTo(page.locator('#column-b'));
  await expect(page.locator('#column-a')).toHaveText('B');
});

test('upload a generated in-memory file', async ({ page }) => {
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

## TypeScript equivalent

```typescript
await page.locator('#file-upload').setInputFiles({
  name: 'generated.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('Created at runtime'),
});
```

## Real-world example

Document management portals (insurance claims, HR onboarding) rely heavily on upload flows; kanban boards and dashboard widget reordering rely on drag-and-drop; invoice/report downloads rely on the `download` event.

## Industry usage

QA teams commonly build a small shared helper (`uploadFile(page, locatorSelector, content)`) once this pattern is used across many spec files — a preview of Page Object thinking.

## Best practices

- Prefer in-memory buffers over committed binary fixtures when content doesn't need to be a "real" file type
- Always pair uploads/downloads with an assertion confirming the app acknowledged the action
- Wrap download-triggering actions in `Promise.all([waitForEvent, action])` to avoid races
- Clean up generated/downloaded files between test runs if they accumulate

## Common mistakes

- Trying to interact with the OS-native file picker dialog instead of using `setInputFiles()` directly
- Using `dragTo()` on a non-HTML5 custom drag implementation and seeing no effect
- Triggering the download click before awaiting `waitForEvent('download')`, causing a race condition
- Leaving stale downloaded files around, causing false positives on test reruns

## Screenshot placeholder

`assets/upload-download-flow.png` — diagram of setInputFiles vs native file dialog vs download event.

## Playwright mapping

Used directly in [Day 12](../01-Roadmap/Day-12-Drag-Drop-Upload-and-Download.md); appears again in domain projects under [12-Real-Time-Projects](../../12-Real-Time-Projects/README.md).

## Practice exercises

1. Upload two files sequentially and assert each confirmation independently.
2. Download a file and assert its saved path is truthy and non-empty.

## Interview questions

1. How does `setInputFiles()` avoid the native OS file dialog?
2. When would `dragTo()` fail, and what's the fallback approach?
3. How do you avoid a race condition when capturing a file download?

## Related lessons

- [01-Frames-and-Multiple-Tabs.md](./01-Frames-and-Multiple-Tabs.md)
- [03-Visual-and-Data-Driven-Basics.md](./03-Visual-and-Data-Driven-Basics.md)
- [Day 12 — Drag, Drop, Upload, Download](../01-Roadmap/Day-12-Drag-Drop-Upload-and-Download.md)

## Examples

- [`examples/drag-drop-upload-download.spec.js`](./examples/drag-drop-upload-download.spec.js)
