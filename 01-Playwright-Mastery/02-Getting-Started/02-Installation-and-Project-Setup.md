# Installation and Project Setup

## What

The process of scaffolding a new Playwright project with `npm init playwright@latest`, which installs `@playwright/test`, downloads browser binaries, and generates a starter config and example tests.

## Why

A correct, minimal setup prevents most "it doesn't work" issues later (missing browsers, wrong Node version, no config). Doing it deliberately once, and understanding every generated file, saves hours of confusion in later modules.

## When

Run this once per new project/repository. Re-run `npx playwright install` whenever you add a new browser project or update the `@playwright/test` version (browser binaries are versioned together with the library).

## Where

This is the very first practical step of [Day 01](../01-Roadmap/Day-01-Install-and-First-Test.md) and the entry point of the entire Playwright Mastery module.

## Advantages

- Zero manual driver management (no ChromeDriver/GeckoDriver version matching)
- Generates a working config and example test you can run immediately
- Cross-platform: same command works on macOS, Windows, Linux, and CI runners

## Disadvantages

- First install downloads ~300+ MB of browser binaries — slow on constrained networks/CI without caching
- Global Node/npm version mismatches can still cause install issues (Node 18+ recommended)

## Syntax

```bash
npm init playwright@latest
# Prompts:
#   TypeScript or JavaScript? -> JavaScript
#   Tests folder name? -> tests
#   Add a GitHub Actions workflow? -> Yes/No
#   Install Playwright browsers? -> Yes
```

Generated structure:

```
my-project/
├── playwright.config.js
├── package.json
├── tests/
│   └── example.spec.js
└── tests-examples/
    └── demo-todo-app.spec.js
```

## Example

```javascript
// package.json (relevant scripts Playwright adds)
{
  "scripts": {
    "test": "playwright test"
  },
  "devDependencies": {
    "@playwright/test": "^1.48.0"
  }
}
```

```bash
npx playwright test          # run the whole suite
npx playwright test --ui     # interactive UI mode
npx playwright install       # (re)install browser binaries only
```

## TypeScript equivalent

Choosing "TypeScript" at the prompt generates `playwright.config.ts` and `*.spec.ts` files with `import`/`export` syntax instead of `require`/`module.exports` — the CLI commands are identical.

## Real-world example

CI pipelines typically cache the Playwright browser binary folder (`~/.cache/ms-playwright` on Linux/macOS) between runs to avoid a ~1-2 minute re-download on every job.

## Industry usage

Every Playwright project — from a solo learner's repo to a large enterprise monorepo — starts from this same scaffolding command; enterprises usually add their own `playwright.config.js` overrides on top afterward.

## Best practices

- Commit `playwright.config.js`, `package.json`, and `package-lock.json`
- Add `node_modules/`, `test-results/`, `playwright-report/`, and `playwright/.auth/` to `.gitignore`
- Pin the `@playwright/test` version in CI to avoid silent behavior changes between runs
- Delete the generated example/demo tests once you no longer need them as reference

## Common mistakes

- Committing `node_modules/` or generated report/artifact folders
- Running tests before `npx playwright install` finishes, then blaming Playwright for "broken" browsers
- Using an old Node.js version (pre-16) incompatible with current Playwright releases
- Editing the generated `example.spec.js` in place instead of writing new, purposeful spec files

## Screenshot placeholder

`assets/npm-init-playwright-prompts.png` — terminal screenshot of the scaffolding prompts.

## Playwright mapping

Everything in this module depends on a correctly scaffolded project — Day 01 through Day 15 all assume this structure exists.

## Practice exercises

1. Scaffold a brand-new project and delete the generated demo tests.
2. Explain, in your own words, what each generated file/folder is for.
3. Add `playwright/.auth/` to `.gitignore` even before it's used (Day 07 will need it).

## Interview questions

1. What does `npm init playwright@latest` actually install and configure?
2. Why does Playwright ship its own browser binaries instead of using the system browser?
3. What should always be excluded from version control in a Playwright project, and why?

## Related lessons

- [01-Why-Playwright.md](./01-Why-Playwright.md)
- [03-Test-Anatomy-and-CLI.md](./03-Test-Anatomy-and-CLI.md)
- [Day 01 — Install & First Test](../01-Roadmap/Day-01-Install-and-First-Test.md)
