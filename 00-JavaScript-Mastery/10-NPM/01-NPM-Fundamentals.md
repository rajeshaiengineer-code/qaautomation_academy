# NPM Fundamentals

## What

Package manager and script runner for Node.

## Why

Install Playwright and manage versions.

## When

Project setup and dependency updates.

## Where

package.json ecosystems.

## Advantages

- Huge registry
- Scripts standardization

## Disadvantages

- Supply-chain risks — pin & review

## Real-world examples

npm i @playwright/test

## Industry usage

npm/yarn/pnpm all read package.json ideas.

## Best practices

- Commit lockfile
- Least privilege deps

## Common mistakes

- node_modules in git

## Syntax

```bash
npm init -y
npm install lodash
npm run test
```

## Code example (JavaScript first)

```json
{ "scripts": { "test": "node --test" } }
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Playwright install via npm; scripts wrap test commands.

## Diagram

```mermaid
flowchart TD
  concept[NPM_Fundamentals] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

semver ^ vs ~ explanation.

## Homework

Create package with three scripts.

## Interview questions

- Define NPM Fundamentals in one minute.
- When would you avoid this feature?
- Give an automation-specific example.
