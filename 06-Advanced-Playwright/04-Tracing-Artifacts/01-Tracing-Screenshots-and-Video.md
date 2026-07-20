# Tracing, Screenshots, and Video

## What
Playwright captures **trace** (timeline, network, snapshots), **screenshot**, **video** on failure or always.

## Why
Reproduce CI failures without re-running locally; share artifacts in PRs.

## When
`trace: 'on-first-retry'` or `'retain-on-failure'` in CI; `'on'` for debugging flakies.

## Where
playwright.config `use: { trace, screenshot, video }`; `npx playwright show-trace`.

## Advantages
Full network log inside trace; DOM snapshots at each step.

## Disadvantages
Large artifacts; storage cost in CI.

## Best practices
Upload traces as CI artifacts; use `--trace on` locally for one failing test.

## Common mistakes
Enabling video always in large suites; not downloading CI artifacts.

## Homework
Configure retain-on-failure and document trace review checklist.

## Interview questions
1. Trace vs HAR?
2. When use screenshot: 'only-on-failure'?


## Examples

See `examples/` in this folder.
