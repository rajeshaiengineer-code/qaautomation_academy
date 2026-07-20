# Day 06 — Objects and JSON

## Learning objectives

- Model entities with objects
- Read/write JSON safely
- Destructure props for cleaner tests

## Estimated time

5 hours

## Theory

Objects are key-value maps for entities (user, product, config). JSON is the wire format for APIs and many fixtures. `JSON.parse` / `JSON.stringify` convert between strings and objects.

## Practical coding

1. Build a product object  
2. Deep-read nested address fields with optional chaining intro  
3. Round-trip JSON stringify/parse  
4. Merge configs with spread (preview)

## Examples

```javascript
const product = { id: 1, name: 'Backpack', price: 29.99 };
const raw = JSON.stringify(product);
const again = JSON.parse(raw);
console.log(again.name);
```

## Homework

Write `safeJsonParse(text, fallback)`.

## Mini assignment

`day06-config.json` + loader script validating required keys.

## Revision

reference copy vs clone; JSON limitations (undefined, functions)

## Interview questions

1. JSON vs object literal?
2. How do you deep clone?
3. What values cannot be represented in JSON?

## Best practices

- Validate required keys early
- Keep fixtures as .json for non-logic data
- Prefer optional chaining for nested reads

## Common mistakes

- Assuming JSON.parse never throws
- Sharing one mutable config across parallel tests

## Real-world usage

API contracts and config files.

## Automation usage / Playwright mapping

Playwright API tests assert JSON bodies; storage state is JSON.

## Resources

- ../06-Objects/01-Objects-Fundamentals.md
- ../06-Objects/02-JSON.md

## Related lessons

- Concept folder: [../06-Objects/](../06-Objects/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways
