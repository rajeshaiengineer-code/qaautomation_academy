# Merge Conflicts and Releases

## What

A **merge conflict** occurs when Git cannot auto-merge overlapping changes. **Releases** tag stable points in history (`v1.0.0`) for framework or test suite versions.

## Why

Multiple engineers editing the same Page Object or config causes conflicts — resolving them correctly prevents duplicate locators or broken imports.

## When

- Pull/rebase brings conflicting commits
- Merging long-lived branches
- Cutting a release after regression pass

## Where

- Conflict markers in files: `<<<<<<<`, `=======`, `>>>>>>>`
- GitHub web editor for simple conflicts
- Tags and GitHub Releases for artifacts

## Advantages

- Tags enable reproducible test runs: `git checkout v2.0.0 && npm test`
- Release notes document breaking framework changes

## Disadvantages

- Conflicts in generated files or lockfiles are tedious
- Mis-resolved conflicts cause silent test failures

## Real-world examples

- Two PRs rename the same selector — conflict in `LoginPage.js`
- Tag `framework-v3.1.0` after green nightly; attach HTML report

## Industry usage

Semantic versioning for shared libraries; changelog in release notes; hotfix branches from tags.

## Best practices

- Pull `main` frequently to minimize conflict size
- Use IDE merge tool; run tests after every resolution
- Never commit conflict markers
- Annotated tags: `git tag -a v1.0.0 -m "First stable POM release"`

## Common mistakes

- Accepting "theirs" or "ours" blindly without reading
- Forgetting to `git add` after resolving
- Tagging without CI green on that commit

## Syntax

```bash
git merge feature/x          # triggers conflict
# edit files, remove markers
git add .
git commit                   # completes merge
git tag -a v1.0.0 -m "Release 1.0.0"
git push origin v1.0.0
git push origin --tags
```

## Example — resolve conflict in test file

```javascript
// BEFORE (conflict markers)
<<<<<<< HEAD
await page.getByRole('button', { name: 'Login' }).click();
=======
await page.locator('#login-button').click();
>>>>>>> feature/login-refactor

// AFTER (keep semantic locator)
await page.getByRole('button', { name: 'Login' }).click();
```

## Practice exercises

1. Create intentional conflict on two branches; resolve manually.
2. Create annotated tag and push; view on GitHub Releases.
3. Use `git mergetool` if configured.

## Homework

Write a release checklist: regression scope, tag name, rollback plan.

## Interview questions

1. Steps to resolve a merge conflict?
2. Difference between lightweight and annotated tags?
3. How would you roll back a bad release tag?
