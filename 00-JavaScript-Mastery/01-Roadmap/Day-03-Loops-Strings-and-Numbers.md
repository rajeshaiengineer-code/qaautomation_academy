# Day 03 — Loops, Strings, and Numbers

## Learning objectives

- Iterate with for, while, for...of, and array iteration methods intro
- Manipulate strings for selectors, messages, and parsing
- Handle numbers, rounding, and NaN safely

## Estimated time

5 hours

## Theory

Loops repeat work: validating rows, generating data, retrying. Strings are immutable sequences; numbers are IEEE floats (watch money and floats).

Prefer `for...of` for readable iteration over arrays of test data.

## Practical coding

1. Loop 1..10 and print even numbers  
2. Parse `' $29.99 '` into a number  
3. Build a CSV line from an array of cells  
4. Detect NaN with `Number.isNaN`

## Examples

```javascript
const prices = ['$10.00', '$20.50', '$5'];
const total = prices
  .map((p) => Number(p.replace('$', '')))
  .reduce((sum, n) => sum + n, 0);
console.log(total.toFixed(2));
```

## Homework

Count vowels in a string; reverse a string without built-in reverse cheat if possible.

## Mini assignment

`day03-inventory-total.js`: sum product prices from a string array.

## Revision

for vs for...of; template upcoming; parseFloat vs Number; immutability of strings

## Interview questions

1. Why can 0.1 + 0.2 !== 0.3?
2. for...in vs for...of?
3. How do you safely parse currency strings?

## Best practices

- Use Number.isNaN / Number.isFinite
- Trim user-facing strings
- Avoid magic loop indexes when for...of works

## Common mistakes

- Using parseInt without radix on non-integers carelessly
- Mutating strings as if they were arrays

## Real-world usage

Log parsing, price checks, ID formatting.

## Automation usage / Playwright mapping

Playwright often asserts text with trim/includes and loops table rows.

## Resources

- MDN: Loops and iteration
- ../03-Programming-Fundamentals/02-Loops.md
- ../03-Programming-Fundamentals/03-Strings-and-Numbers.md

## Related lessons

- Concept folder: [../03-Programming-Fundamentals/](../03-Programming-Fundamentals/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways
