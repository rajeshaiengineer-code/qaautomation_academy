# Cursor for QA Engineers

## What

**Cursor** is an AI-native IDE (VS Code fork) with codebase-aware chat, inline edit, and agent mode for multi-file changes.

## Why

Faster POM refactors, spec generation from existing patterns, and repo-wide locator migrations.

## When

- Adding tests matching existing framework style
- Refactoring duplicated login steps into fixture
- Updating selectors after UI change across many files

## Key features for QA

| Feature | Use |
|---------|-----|
| `@file` context | Include Page Object in prompt |
| Agent | Multi-file POM + spec creation |
| Rules | Enforce no `waitForTimeout`, prefer getByRole |
| Terminal | Run `npx playwright test` in loop |

## Example prompt in Cursor

```
@pages/LoginPage.js @tests/login.spec.js
Add data-driven tests for locked_out_user and invalid password.
Match existing POM style. Use test.describe and tags @smoke @login.
Do not use page.waitForTimeout.
```

## Best practices

- Index repo; add `.cursor/rules` for QA standards
- Review every diff — agent can break imports
- Run tests after each agent pass
- Link to [17-Documentation/coding-standards.md](../../17-Documentation/coding-standards.md)

## Practice exercises

1. Use Cursor to extract a helper from 3 duplicated spec blocks.
2. Add `@smoke` tag to all login tests via agent — verify diff.

## Interview questions

1. Cursor vs Copilot for framework work?
2. How do project rules improve AI output?
