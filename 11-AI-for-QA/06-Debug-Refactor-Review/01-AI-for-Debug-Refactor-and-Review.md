# AI for Debug, Refactor, and Code Review

## What

Using AI to diagnose failures, suggest refactors, and perform first-pass code review on automation PRs.

## Debug workflow

1. Paste error message + relevant code + config snippet
2. Ask for ranked causes and minimal fix
3. Apply fix; re-run with `--trace on`
4. If still failing, paste trace viewer summary

## Refactor prompts

```
Refactor this spec to use fixtures from auth.setup.js.
Remove duplicated login. Keep tags. File: @tests/checkout.spec.js
```

## Review checklist prompt

```
Review this PR diff as Staff SDET. Check:
- No waitForTimeout
- Web-first assertions
- POM boundaries respected
- Stable locators
Output: Critical / Major / Minor findings in markdown.
```

## Best practices

- Provide minimal reproducible snippet
- Ask AI to cite Playwright doc sections
- You remain accountable — don't merge unreviewed AI fixes

## Practice exercises

1. Introduce intentional flake; use AI to suggest stable replacement.
2. Run review prompt on a sample PR from your repo.

## Interview questions

1. How can AI help debug CI-only failures?
2. Limits of AI code review for test code?
