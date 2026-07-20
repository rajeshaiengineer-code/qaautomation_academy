# Multi-User and Multi-Context Patterns

## What
Multiple **browser contexts** in one test — isolated cookies/storage — simulate two users (buyer + admin).

## Why
Test chat, approvals, concurrent sessions, permission boundaries.

## When
Two users interact; verify admin sees change user made.

## Where
```javascript
const adminContext = await browser.newContext();
const userContext = await browser.newContext();
```

## Advantages
True isolation; no logout/login dance in one context.

## Disadvantages
More memory; must close contexts explicitly.

## Best practices
Use descriptive variable names; close contexts in finally block.

## Common mistakes
Reusing same context expecting isolation; forgetting await on newPage.

## Homework
Two-context test: user A creates item, user B verifies visibility rules.

## Interview questions
1. Context vs browser vs page?
2. How test RBAC with two contexts?


## Examples

See `examples/` in this folder.
