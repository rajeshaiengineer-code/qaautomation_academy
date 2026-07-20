# Day 05 — Arrays for Test Data

## Learning objectives

- Create and mutate arrays intentionally
- Use map, filter, find, some, every, reduce
- Model lists of users, products, and expected rows

## Estimated time

5 hours

## Theory

Arrays hold ordered collections. In QA, almost all data-driven testing is array iteration plus mapping to cases.

Prefer non-mutating patterns (`map`/`filter`) when sharing fixtures across tests.

## Practical coding

1. Filter active users
2. Map users to usernames
3. Find a product by id
4. Reduce order lines to a total

## Examples

```javascript
const users = [
  { user: 'standard_user', active: true },
  { user: 'locked_out_user', active: false },
];
const runnable = users.filter((u) => u.active).map((u) => u.user);
```



## Homework

Implement `unique(arr)` and `chunk(arr, size)`.

## Mini assignment

`day05-data-driven.js`: array of login cases with expected results.

## Revision

mutating vs non-mutating methods; shallow copies

## Interview questions

1. map vs forEach?
2. How do you clone an array?
3. What does reduce buy you in test reporting?



## Best practices

- Immutable updates for shared fixtures
- Use find for single match
- Keep test data arrays in dedicated files



## Common mistakes

- Mutating fixture arrays inside a test
- Using map when you need filter



## Real-world usage

CSV/JSON datasets become arrays of cases.

## Automation usage / Playwright mapping

test.describe loops and parameterized cases.

## Resources

- ../05-Arrays/01-Arrays-Fundamentals.md
- ../05-Arrays/02-Array-Methods.md



## Related lessons

- Concept folder: [../05-Arrays/](../05-Arrays/)



## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways