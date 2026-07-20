# Day 11 — NPM and JavaScript Modules

## Learning objectives

- Initialize a package and use package.json scripts
- Install dependencies and understand semver basics
- Write ESM import/export modules

## Estimated time

5 hours

## Theory

NPM manages packages. `package.json` defines metadata and scripts (`test`, `lint`). Modules split code into reusable files — essential for framework structure.

## Practical coding

1. `npm init -y` in a sandbox folder  
2. Add a script `"start": "node index.js"`  
3. Export helpers from `utils.js` and import them  
4. Explain dependencies vs devDependencies

## Examples

```javascript
// utils.js
export function titleCase(s) {
  return s.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
}

// index.js
import { titleCase } from './utils.js';
console.log(titleCase('sauce demo'));
```

## Homework

Create a tiny package with two modules and one npm script.

## Mini assignment

`day11-mini-package/` with README instructions.

## Revision

default vs named exports; lockfiles purpose

## Interview questions

1. What is package-lock.json for?
2. CommonJS vs ESM?
3. What belongs in devDependencies?

## Best practices

- Pin major versions thoughtfully
- Scripts for all common tasks
- One clear public export surface

## Common mistakes

- Committing node_modules
- Circular imports

## Real-world usage

Every Node project.

## Automation usage / Playwright mapping

`@playwright/test` is an npm dependency; tests import from it.

## Resources

- ../10-NPM/01-NPM-Fundamentals.md
- ../11-Modules/01-ES-Modules.md

## Related lessons

- Concept folder: [../10-NPM/](../10-NPM/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways
