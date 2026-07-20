# Day 11 — Frames, Tabs, Mouse, and Keyboard

## Learning objectives

- Locate elements inside an `<iframe>` using `frameLocator()`
- Handle new tabs/windows and popups opened by the app under test
- Use low-level mouse control (`hover`, `mouse.move`, `mouse.down/up`) for custom widgets
- Use `keyboard.press()` and key combinations for shortcuts and non-standard inputs

## Estimated time

5–6 hours

## Theory

**Frames**: `page.locator()` only searches the top-level document. Content inside an `<iframe>` needs `page.frameLocator('iframe-selector')`, which returns a `FrameLocator` you can query exactly like a page.

**Tabs/popups**: actions like clicking `target="_blank"` links open a *new* `Page` object in the same `BrowserContext`. You must explicitly wait for it: `const [newPage] = await Promise.all([context.waitForEvent('page'), locator.click()])`.

**Mouse**: most clicks should use `locator.click()` (auto-waits, scrolls into view). Raw `page.mouse` methods are for custom drag/canvas/hover-path scenarios where you need pixel-level control.

**Keyboard**: `locator.press('Enter')` for a single field, or `page.keyboard.press('Control+A')` for global shortcuts, when there's no better locator-scoped action.

```mermaid
flowchart TB
  page[Top_Level_Page] --> frame[frameLocator_iframe]
  page --> popupEvent[context_waitForEvent_page]
  popupEvent --> newTab[New_Page_Object]
  page --> mouse[page_mouse_move_down_up]
  page --> keyboard[page_keyboard_press]
```

SauceDemo has no iframes/popups by default, so today's frame/tab practice uses a public practice site (e.g., `https://the-internet.herokuapp.com/iframe` and `/windows`) alongside SauceDemo for the mouse/keyboard portion.

## Practical Session

1. Frame handling:

   ```javascript
   const { test, expect } = require('@playwright/test');

   test('type inside a TinyMCE iframe editor', async ({ page }) => {
     await page.goto('https://the-internet.herokuapp.com/iframe');
     const editorFrame = page.frameLocator('#mce_0_ifr');
     await editorFrame.locator('#tinymce').fill('Hello from Playwright');
     await expect(editorFrame.locator('#tinymce')).toContainText('Hello from Playwright');
   });
   ```

2. New tab handling:

   ```javascript
   test('open and switch to a new tab', async ({ page, context }) => {
     await page.goto('https://the-internet.herokuapp.com/windows');
     const [newPage] = await Promise.all([
       context.waitForEvent('page'),
       page.getByRole('link', { name: 'Click Here' }).click(),
     ]);
     await newPage.waitForLoadState();
     await expect(newPage).toHaveURL(/new/);
   });
   ```

3. Keyboard shortcuts on SauceDemo:

   ```javascript
   test('submit login with Enter key instead of clicking', async ({ page }) => {
     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByPlaceholder('Password').press('Enter');
     await expect(page).toHaveURL(/inventory.html/);
   });
   ```

4. Low-level mouse hover path (menu example): use `page.mouse.move(x, y)` twice with different coordinates and a small delay, then click, documenting when this is necessary versus `locator.hover()`.

## Revision

- `frameLocator()` vs `page.locator()` — why frames need a different entry point
- Waiting for a new tab/popup via `context.waitForEvent('page')`
- When `locator.click()`/`.hover()` is enough vs when raw `page.mouse` is required
- `locator.press()` vs `page.keyboard.press()` scope difference

## Homework

Write a test on `the-internet.herokuapp.com/windows` that opens the new tab, asserts its content, then closes it and confirms the original page is still on the original URL and still interactive (e.g., can find an element on it).

## Mini Project

Combine today's skills: navigate to the iframe practice page, type into the editor, then in the same test open a second tab to a different URL, assert both tabs' content independently, and finally close the second tab and continue interacting with the first.

## Interview Questions

1. Why can't `page.locator()` find elements inside an iframe directly, and what fixes that?
2. How do you reliably wait for and capture a newly opened tab/popup in Playwright?
3. When would you use `page.mouse` directly instead of `locator.click()`/`.hover()`?
4. What's the difference in scope between `locator.press('Enter')` and `page.keyboard.press('Enter')`?
5. How would you test a page with nested iframes (a frame inside a frame)?

## Common Mistakes

- Trying `page.locator('#tinymce')` directly on an editor that lives inside an iframe and getting a "not found" timeout
- Clicking a link that opens a new tab without waiting for the `page` event first, then trying to interact with a `newPage` that doesn't exist yet
- Overusing `page.mouse` for simple clicks that `locator.click()` would handle more reliably (auto-scroll, auto-wait)
- Forgetting to close extra tabs/contexts opened during a test, leaking resources across a long suite run

## Best Practices

- Always use `frameLocator()` for iframe content, never try to escape into the frame's raw document
- Wrap popup-triggering actions in `Promise.all([context.waitForEvent('page'), action])` to avoid race conditions
- Reserve raw `page.mouse`/`page.keyboard` for cases with no adequate locator-level API
- Close pages/tabs you no longer need within the test to keep resource usage predictable

## Real-world Examples

Rich text editors (TinyMCE, CKEditor), payment widgets, and "open in new tab" download/print flows are the most common real-world reasons to reach for frames and tab handling.

## Playwright mapping

These APIs live in [11-Advanced-UI](../11-Advanced-UI/README.md) and are common in insurance, banking, and CMS-style real-time projects covered later in the academy.

## Resources

- https://playwright.dev/docs/frames
- https://playwright.dev/docs/pages
- https://playwright.dev/docs/input#mouse-click
- [../11-Advanced-UI/](../11-Advanced-UI/README.md)

## Related lessons

- Concept folder: [../11-Advanced-UI/](../11-Advanced-UI/README.md)

## Expected Outcome

You can automate content inside iframes, handle new tabs/popups without race conditions, and know when to drop down to raw mouse/keyboard APIs.

## Daily Checklist

- [ ] Iframe editor test passing
- [ ] New tab handling test passing
- [ ] Enter-key login test passing
- [ ] Homework: tab open/close/return-to-original test passing
- [ ] Mini project combined iframe+tab test passing
- [ ] Interview questions answered aloud
