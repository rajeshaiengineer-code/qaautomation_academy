# GitHub Copilot for Test Automation

## What

**GitHub Copilot** provides inline code completions and chat in VS Code/JetBrains based on context and comments.

## Why

Speeds repetitive Arrange-Act-Assert blocks and Page Object boilerplate when patterns are clear.

## When

- Writing similar tests after first example exists
- Completing assertion chains
- Generating JSON test data structures

## Example — comment-driven test

```javascript
// Test: SauceDemo login with standard_user lands on inventory page
// Use getByRole; tag @smoke
test('valid login', async ({ page }) => {
  // Copilot suggests remaining steps from comment
});
```

## Best practices

- Lead with descriptive comment + function signature
- Accept partial suggestions; edit locators
- Use Copilot Chat for "explain this failure"
- Disable for sensitive files (.env patterns)

## Limitations

- Weak on full framework architecture decisions
- May suggest deprecated APIs — verify Playwright docs

## Practice exercises

1. Write 5 tests where first is manual, rest Copilot-assisted — compare time.
2. Intentionally bad comment — observe bad suggestions.

## Interview questions

1. How do you prevent Copilot from introducing anti-patterns?
2. Copilot vs Cursor Agent for multi-file changes?
