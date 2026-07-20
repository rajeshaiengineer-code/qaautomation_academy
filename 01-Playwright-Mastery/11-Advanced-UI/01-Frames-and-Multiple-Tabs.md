# Frames and Multiple Tabs

## What

`frameLocator()` for querying inside `<iframe>` elements, and `context.waitForEvent('page')` for capturing new tabs/popups opened by the app under test.

## Why

The top-level `page.locator()` cannot see into an iframe's separate document; and clicking something that opens a new tab creates a brand-new `Page` object that must be explicitly awaited, or you'll try to interact with it before it exists.

## When

Use `frameLocator()` for any embedded widget living in an iframe (rich text editors, payment widgets, embedded video). Use `context.waitForEvent('page')` for any `target="_blank"` link or JS-driven `window.open()`.

## Where

Common in CMS/editor-heavy apps, payment integrations, and "open in new tab" flows; used from [Day 11](../01-Roadmap/Day-11-Frames-Tabs-Mouse-and-Keyboard.md) onward.

## Advantages

- `frameLocator()` gives the exact same fluent API as `page.locator()`, just scoped to the frame
- `waitForEvent('page')` avoids race conditions when capturing new tabs
- Both mechanisms compose with everything already learned (filters, assertions, actions)

## Disadvantages

- Nested iframes require chaining `frameLocator()` calls, which can get verbose
- Popups blocked by browser popup-blockers in some contexts may behave differently than in a real user session (Playwright generally bypasses this, but cross-origin popups can have limited access)

## Syntax

```javascript
const editorFrame = page.frameLocator('#mce_0_ifr');
await editorFrame.locator('#tinymce').fill('Hello');

const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.getByRole('link', { name: 'Click Here' }).click(),
]);
await newPage.waitForLoadState();
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('type inside an iframe editor', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe');
  const editorFrame = page.frameLocator('#mce_0_ifr');

  await editorFrame.locator('#tinymce').fill('Hello from Playwright');
  await expect(editorFrame.locator('#tinymce')).toContainText('Hello from Playwright');
});

test('capture and assert on a newly opened tab', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);
  await newPage.waitForLoadState();

  await expect(newPage).toHaveURL(/new/);
  await newPage.close();
});
```

## TypeScript equivalent

```typescript
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.getByRole('link', { name: 'Click Here' }).click(),
]);
```

## Real-world example

Rich text editors (TinyMCE/CKEditor) embedded in CMS admin panels, and "view invoice PDF in new tab" links in billing dashboards, are the most common real-world triggers for these two APIs.

## Industry usage

Insurance and banking portals frequently embed third-party widgets (e-signature, document viewers) inside iframes — QA teams maintain dedicated `frameLocator()`-based page objects for these.

## Best practices

- Always use `frameLocator()` for iframe content; never try to query into it from `page.locator()`
- Wrap popup-triggering actions in `Promise.all([waitForEvent, action])` to avoid races
- Close extra tabs/pages you no longer need within the test
- Chain `frameLocator()` calls explicitly for nested frames, one level at a time

## Common mistakes

- Trying `page.locator('#tinymce')` directly and getting a "not found" timeout because it's inside an iframe
- Triggering a popup-opening click *before* setting up `waitForEvent('page')`, causing a missed event
- Leaking open tabs/pages across a long test file, causing resource growth
- Forgetting `newPage.waitForLoadState()` before asserting on the new tab's content

## Screenshot placeholder

`assets/frame-and-tab-devtools.png` — DevTools frame tree next to a two-tab browser window.

## Playwright mapping

Used directly in [Day 11](../01-Roadmap/Day-11-Frames-Tabs-Mouse-and-Keyboard.md) and reused in [06-Advanced-Playwright/05-Multi-User-Contexts](../../06-Advanced-Playwright/05-Multi-User-Contexts/README.md).

## Practice exercises

1. Automate typing into the TinyMCE iframe practice page and assert the content.
2. Open a new tab, assert its URL, close it, and confirm the original page is still usable.

## Interview questions

1. Why doesn't `page.locator()` find elements inside an iframe?
2. How do you reliably capture a newly opened tab without a race condition?
3. How would you handle a frame nested inside another frame?

## Related lessons

- [02-Drag-Drop-Upload-Download.md](./02-Drag-Drop-Upload-Download.md)
- [Day 11 — Frames, Tabs, Mouse, Keyboard](../01-Roadmap/Day-11-Frames-Tabs-Mouse-and-Keyboard.md)

## Examples

- [`examples/frames-and-tabs.spec.js`](./examples/frames-and-tabs.spec.js)
