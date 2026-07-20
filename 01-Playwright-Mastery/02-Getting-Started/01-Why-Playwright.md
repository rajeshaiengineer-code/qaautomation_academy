# Why Playwright

## What

Playwright is an open-source (MIT), Microsoft-maintained browser automation library and test runner that drives Chromium, Firefox, and WebKit through a single unified API, in JavaScript/TypeScript, Python, Java, or .NET.

## Why

Modern web apps are dynamic (SPAs, async rendering, network-driven UI updates). Older tools like Selenium WebDriver need manual waits and separate driver binaries per browser; Playwright auto-waits for elements to be actionable and ships its own browser binaries, which removes most classic flakiness sources at the framework level.

## When

Use Playwright for any browser-based UI automation: functional regression, smoke suites, cross-browser checks, visual checks, and UI-adjacent API checks. It is not the right tool for native mobile app automation (use Appium) or pure load testing (use k6/JMeter).

## Where

Playwright sits at the top of this academy's automation stack: it is the engine behind every later module — [Industry Test Cases](../../02-Industry-Test-Cases/README.md), [POM Framework](../../03-Playwright-POM-Framework/README.md), [BDD Cucumber](../../04-BDD-Cucumber-Framework/README.md), and [API Automation](../../05-API-Automation/README.md).

## Advantages

- Auto-waiting removes most manual `sleep`/`wait` calls
- One API for Chromium, Firefox, and WebKit
- Built-in test runner with parallel workers, fixtures, tracing, and reporting
- Fast — communicates over a lightweight protocol, not the W3C WebDriver wire protocol
- First-class network interception and mocking

## Disadvantages

- Younger ecosystem than Selenium — fewer third-party integrations in some enterprise tooling
- WebKit on Linux is not identical to real macOS Safari (close, but not 100% the same engine build)
- No native mobile app (Appium-style) automation

## Syntax

```javascript
const { test, expect } = require('@playwright/test');

test('title of the test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');
});
```

## TypeScript equivalent

```typescript
import { test, expect } from '@playwright/test';

test('title of the test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');
});
```

Only the import syntax changes; the API surface is identical.

## Real-world example

A team migrating from Selenium+Cucumber to Playwright typically reports fewer `StaleElementReferenceException`-style failures and faster CI runtimes purely from removing manual waits and running true parallel workers.

## Industry usage

Playwright is used at Microsoft, and widely adopted across startups and enterprises building SPA-heavy products (React/Angular/Vue) where async rendering makes classic Selenium suites flaky.

## Best practices

- Pick Playwright when the app under test is browser-based and you want speed + low flakiness
- Evaluate WebKit results carefully if Safari-specific bugs matter to your product
- Start every new suite with `npm init playwright@latest` rather than hand-wiring the library

## Common mistakes

- Assuming Playwright and Selenium share the same API (`driver.findElement` vs `page.locator`) — they don't
- Believing Playwright's WebKit project is a 1:1 substitute for manual Safari testing
- Choosing Playwright for native mobile app testing (wrong tool for that job)

## Screenshot placeholder

`assets/why-playwright-architecture.png` — diagram of Playwright driving Chromium/Firefox/WebKit from one Node.js process.

## Playwright mapping

This lesson is the "why" behind every subsequent lesson in this module — Days 01–15 and every concept folder assume this context.

## Practice exercises

1. List three reasons a team might migrate from Selenium to Playwright.
2. Name one scenario where Selenium or another tool might still be preferred over Playwright.

## Interview questions

1. How is Playwright architecturally different from Selenium WebDriver?
2. What browsers does Playwright support and how are they distributed?
3. What class of automation is Playwright *not* suited for?

## Related lessons

- [02-Installation-and-Project-Setup.md](./02-Installation-and-Project-Setup.md)
- [Day 01 — Install & First Test](../01-Roadmap/Day-01-Install-and-First-Test.md)
