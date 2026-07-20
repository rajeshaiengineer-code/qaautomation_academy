# Day 09 — Async JavaScript: Promises, Await, Fetch

## Learning objectives

- Explain the event loop at a practical level
- Chain and await Promises correctly
- Call HTTP APIs with fetch and parse JSON

## Estimated time

6 hours

## Theory

JavaScript is single-threaded with an event loop. Async work returns Promises. `async/await` is syntax sugar for promise flows — essential because Playwright APIs are async.

```mermaid
sequenceDiagram
  participant Test
  participant Promise
  participant API
  Test->>Promise: await fetch
  Promise->>API: HTTP
  API-->>Promise: response
  Promise-->>Test: JSON body
```


## Practical coding

1. Wrap setTimeout in a Promise sleep  
2. Rewrite .then chains to async/await  
3. fetch JSONPlaceholder `/posts/1`  
4. Handle errors with try/catch

## Examples

```javascript
async function getPost(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
```

## Homework

Parallel fetch of 3 posts with Promise.all; compare sequential await.

## Mini assignment

`day09-api-smoke.js` validating keys on a public API response.

## Revision

microtasks; unhandled rejections; async always returns a Promise

## Interview questions

1. What does await do?
2. Promise.all vs allSettled?
3. Why are Playwright methods async?

## Best practices

- Always await Playwright calls
- Fail fast on !res.ok
- Use Promise.all for independent I/O

## Common mistakes

- Forgetting await
- Async forEach pitfalls
- Swallowing errors in empty catch

## Real-world usage

Every network call and timer.

## Automation usage / Playwright mapping

Playwright Test is async end-to-end; APIRequestContext too.

## Resources

- ../08-Async-JS/01-Promises.md
- ../08-Async-JS/02-Async-Await-and-Fetch.md

## Related lessons

- Concept folder: [../08-Async-JS/](../08-Async-JS/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways
