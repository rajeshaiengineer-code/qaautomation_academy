# Custom Fixtures at Scale

## What
Worker-scoped and test-scoped fixtures composed for POM injection, API clients, and test data factories.

## Why
Eliminates duplicated setup across dozens of spec files; enables role-based pages (`adminPage`, `userPage`).

## When
Reuse login/POM setup 3+ times; need parallel-safe worker fixtures for expensive one-time setup.

## Where
`fixtures/base.fixture.js` extended by spec files; see POM module for page object injection.

## Advantages
Composable, lazy, auto-teardown; supports `{ option: true }` for parameterized fixtures.

## Disadvantages
Over-engineering for one-off tests; worker scope misuse causes state leaks.

## Best practices
- One `base.fixture.js` export
- Document fixture scope in README
- Use `{ scope: 'worker' }` only for read-only shared config

## Common mistakes
Mutating worker-scoped objects per test; circular fixture dependencies.

## Homework
Build fixtures: `apiClient`, `loggedInPage`, `testUser` factory.

## Interview questions
1. Test vs worker scope?
2. How inject Page Objects via fixtures?


## Examples

See `examples/` in this folder.
