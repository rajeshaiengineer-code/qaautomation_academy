# Day 10 — Node.js, File System, and Environment Variables

## Learning objectives

- Run scripts with Node and understand process basics
- Read/write files for fixtures and reports
- Load configuration from environment variables

## Estimated time

5 hours

## Theory

Node.js is the runtime for Playwright. `fs`/`fs/promises` manage files. `process.env` injects secrets and environment-specific config without hardcoding.

## Practical coding

1. Read a JSON fixture from disk  
2. Write a small results.log  
3. Read `BASE_URL` from env with fallback  
4. List directory entries

## Examples

```javascript
import fs from 'fs/promises';

const baseUrl = process.env.BASE_URL || 'https://www.saucedemo.com';
const raw = await fs.readFile(new URL('./users.json', import.meta.url), 'utf8');
const users = JSON.parse(raw);
console.log(baseUrl, users.length);
```

## Homework

Script that copies `input.json` to `output.json` with a `generatedAt` field.

## Mini assignment

`day10-env-report.js` printing masked env summary.

## Revision

sync vs async fs; never commit .env secrets

## Interview questions

1. What is Node vs browser JS?
2. Why async fs in servers/tests?
3. How do you pass BASE_URL into CI?

## Best practices

- Use fs/promises
- .env.example without secrets
- Path joins via path/URL APIs

## Common mistakes

- Hardcoded absolute machine paths
- Logging secrets

## Real-world usage

CLI tools, build scripts, test harnesses.

## Automation usage / Playwright mapping

Playwright config reads env; global setup writes storage state files.

## Resources

- ../09-NodeJS/01-Node-Fundamentals.md
- ../09-NodeJS/02-FS-and-Env.md

## Related lessons

- Concept folder: [../09-NodeJS/](../09-NodeJS/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways
