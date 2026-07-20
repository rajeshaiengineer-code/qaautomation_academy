# Day 12 — Error Handling and Browser Storage Basics

## Learning objectives

- Use try/catch/finally and custom errors
- Decide when to throw vs return Result-like objects
- Explain localStorage, sessionStorage, and cookies at a QA level

## Estimated time

5 hours

## Theory

Errors are normal in distributed systems. Catch at boundaries; fail tests with clear messages. Browser storage and cookies matter for auth and session testing (Playwright can manipulate them).

## Practical coding

1. Custom `ValidationError`  
2. Wrap JSON.parse  
3. Document difference between local vs session storage  
4. Sketch how cookies affect login state

## Examples

```javascript
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function assertStatus(code) {
  if (code !== 200) throw new ValidationError(`Unexpected status ${code}`);
}
```

## Homework

Retry helper that catches transient errors 3 times.

## Mini assignment

`day12-safe-parse.js` + tests via console asserts.

## Revision

Error vs exception terminology; finally for cleanup

## Interview questions

1. try/catch vs .catch on promises?
2. What is finally used for?
3. localStorage vs cookies for auth?

## Best practices

- Fail with actionable messages
- Don't catch-and-ignore
- Cleanup in finally/fixtures

## Common mistakes

- Empty catch blocks
- Throwing strings instead of Error

## Real-world usage

API gateways, ETL, UI apps.

## Automation usage / Playwright mapping

Playwright soft vs hard assertions; storageState for auth reuse.

## Resources

- ../12-Error-Handling/01-Try-Catch-Custom-Errors.md
- ../12-Error-Handling/02-DOM-Storage-Cookies.md

## Related lessons

- Concept folder: [../12-Error-Handling/](../12-Error-Handling/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways
