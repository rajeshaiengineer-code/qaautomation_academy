# Cheat Sheet — Async JS

- Promise states: pending | fulfilled | rejected
- `await` pauses an async function
- `Promise.all` fail-fast; `allSettled` wait all
- Always check `res.ok` after fetch
- Avoid async in `forEach`; use `for...of` + await or Promise.all
- Playwright: await every async API
