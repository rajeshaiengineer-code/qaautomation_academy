# Node.js Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

**Related:** [00-JavaScript-Mastery](../../00-JavaScript-Mastery/README.md) · Playwright runs on Node

## Run
```bash
node script.js
node --watch script.js
```

## Modules
- CommonJS: `require()` / `module.exports`
- ESM: `import` / `export` · `"type": "module"` in package.json

## Paths & files
```javascript
const path = require('path');
const fs = require('fs/promises');
path.join(__dirname, 'data', 'users.json');
await fs.readFile(p, 'utf8');
```

## Env
`process.env.BASE_URL` · dotenv `require('dotenv').config()`

## Process
`process.cwd()` · `process.exit(1)` on failure
`process.on('unhandledRejection', ...)`

## Useful for QA
- `child_process.execSync` — run CLI assertions sparingly
- `crypto.randomUUID()` — unique test ids
