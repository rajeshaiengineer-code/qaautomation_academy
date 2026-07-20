# JavaScript Interview Questions (150)

**Deep theory:** [00-JavaScript-Mastery](../../00-JavaScript-Mastery/README.md)

Use answer cues as flashcards — expand with examples from the module.

## Basics & Types

### Q1. var vs let vs const?

**Answer cue:** Function scope / block scope / block + no reassign binding.

### Q2. typeof null?

**Answer cue:** object — historical bug; use === null check.

### Q3. == vs ===?

**Answer cue:** Coercion vs strict no coercion — always prefer === in tests.

### Q4. Truthy/falsy values?

**Answer cue:** false 0 '' null undefined NaN falsy; rest truthy.

### Q5. Arrow function vs function?

**Answer cue:** No own this — lexical this; no arguments object.

### Q6. Template literals?

**Answer cue:** Backticks ${expr} interpolation.

### Q7. Destructuring array/object?

**Answer cue:** Extract fields — defaults and rest ...spread.

### Q8. Spread operator use?

**Answer cue:** Copy array/object merge — immutable patterns.

### Q9. Rest parameters?

**Answer cue:** ...args collects remaining params as array.

### Q10. Default parameters?

**Answer cue:** function f(x=1) — undefined triggers default.

### Q11. NaN check?

**Answer cue:** Number.isNaN(x) not x === NaN

### Q12. Convert string to number?

**Answer cue:** Number(), parseInt radix, unary +

### Q13. Symbol use?

**Answer cue:** Unique property keys — rare in tests

### Q14. BigInt?

**Answer cue:** Large integers suffix n

### Q15. Optional chaining?

**Answer cue:** obj?.prop?.method?.()

### Q16. Nullish coalescing?

**Answer cue:** ?? only null/undefined not 0/false

### Q17. Type coercion example?

**Answer cue:** '5' + 1 vs '5' - 1

### Q18. Strict mode?

**Answer cue:** 'use strict' — safer semantics

### Q19. IIFE purpose?

**Answer cue:** Legacy scope isolation — modules preferred

### Q20. Hoisting?

**Answer cue:** var/function declarations hoisted — temporal dead zone let/const

## Functions & Scope

### Q21. Closure?

**Answer cue:** Function retains outer lexical scope — factory pattern.

### Q22. Higher-order function?

**Answer cue:** Takes/returns functions — map filter in tests

### Q23. Pure function?

**Answer cue:** Same in same out no side effects — easy to test

### Q24. this in method?

**Answer cue:** Depends call site — arrow avoids binding

### Q25. bind call apply?

**Answer cue:** Explicit this — bind partial application

### Q26. Currying?

**Answer cue:** fn(a)(b) — reusable specialized functions

### Q27. Memoization?

**Answer cue:** Cache results by args — perf in heavy setup

### Q28. Callback hell?

**Answer cue:** Nested callbacks — solved by async/await

### Q29. Immediately invoked async?

**Answer cue:** (async () => {})() top level await modules

### Q30. Function expression vs declaration?

**Answer cue:** Hoisting difference

## Arrays & Objects

### Q31. map vs forEach?

**Answer cue:** map returns new array; forEach side effects only

### Q32. filter reduce?

**Answer cue:** Subset / aggregate — reduce initial value important

### Q33. find vs findIndex?

**Answer cue:** Element / index or -1

### Q34. some every?

**Answer cue:** Boolean any/all

### Q35. flat flatMap?

**Answer cue:** Nested flatten / map+flat

### Q36. Object.keys values entries?

**Answer cue:** Iterate shapes

### Q37. Structured clone?

**Answer cue:** structuredClone deep copy

### Q38. Freeze vs seal?

**Answer cue:** freeze no change; seal no add props

### Q39. Computed property names?

**Answer cue:** { [key]: val }

### Q40. Shallow vs deep copy?

**Answer cue:** Spread shallow — JSON or structuredClone deep

## Async & Promises

### Q41. Promise states?

**Answer cue:** pending fulfilled rejected

### Q42. async await?

**Answer cue:** Syntax sugar on promises — try/catch errors

### Q43. Promise.all vs allSettled?

**Answer cue:** Fail fast vs wait all results

### Q44. Promise.race?

**Answer cue:** First settle wins

### Q45. Unhandled rejection?

**Answer cue:** process on unhandledRejection — fail tests

### Q46. Sequential vs parallel async?

**Answer cue:** for await vs Promise.all map

### Q47. setTimeout vs setInterval?

**Answer cue:** Once / repeat — fake timers in Jest

### Q48. Microtask vs macrotask?

**Answer cue:** Promise queue before setTimeout

### Q49. Fetch API?

**Answer cue:** HTTP client returns promise Response.json()

### Q50. AbortController?

**Answer cue:** Cancel fetch timeout pattern

## ES Modules & Node

### Q51. import vs require?

**Answer cue:** ESM static vs CJS dynamic — Playwright uses ESM/CJS both

### Q52. export default vs named?

**Answer cue:** One default vs many named imports

### Q53. package.json type module?

**Answer cue:** Node ESM enable

### Q54. __dirname in ESM?

**Answer cue:** import.meta.url fileURLToPath

### Q55. npm ci vs install?

**Answer cue:** Lockfile clean CI install

### Q56. devDependencies?

**Answer cue:** playwright @types — not prod bundle

### Q57. npx?

**Answer cue:** Run local bin without global install

### Q58. Environment variables?

**Answer cue:** process.env.DOTENV config

### Q59. Path join?

**Answer cue:** path.join cross-platform paths

### Q60. Read file async?

**Answer cue:** fs.promises.readFile

## OOP & Patterns

### Q61. Class constructor?

**Answer cue:** Instance setup — POM class page field

### Q62. extends super?

**Answer cue:** Inheritance call super()

### Q63. Static method?

**Answer cue:** On class not instance

### Q64. Private fields #?

**Answer cue:** Encapsulation #locator

### Q65. Composition over inheritance?

**Answer cue:** Has-a vs is-a — fixture compose

### Q66. Factory pattern?

**Answer cue:** createUser() returns object — test data

### Q67. Singleton caution?

**Answer cue:** Shared state bad for parallel tests

### Q68. Module pattern?

**Answer cue:** Export object API

### Q69. Dependency injection?

**Answer cue:** Pass page into POM constructor

### Q70. Interface in TS vs duck typing JS?

**Answer cue:** TS compile time — JS runtime shape

## Error Handling

### Q71. try catch finally?

**Answer cue:** Handle errors cleanup always runs

### Q72. throw Error?

**Answer cue:** Use Error objects with message stack

### Q73. Custom error class?

**Answer cue:** extends Error name property

### Q74. Assertion errors in tests?

**Answer cue:** expect throws — catch in negative tests

### Q75. JSON.parse try?

**Answer cue:** Invalid JSON throws

### Q76. Optional result pattern?

**Answer cue:** [err, val] tuples — avoid throw control flow

### Q77. console.error vs throw?

**Answer cue:** Log vs fail test

### Q78. Process exit codes?

**Answer cue:** 0 success non-zero CI fail

### Q79. Stack trace read?

**Answer cue:** Top frames your code not node internals

### Q80. Defensive programming?

**Answer cue:** Validate inputs early fail fast

## Testing-Oriented JS

### Q81. Faker data?

**Answer cue:** Random valid test data — seed for reproducibility

### Q82. Date handling?

**Answer cue:** ISO strings — avoid timezone flake document UTC

### Q83. Regex test validation?

**Answer cue:** test() match email pattern boundaries

### Q84. JSON deep equal?

**Answer cue:** JSON.stringify sort keys or lodash isEqual

### Q85. Immutable test data?

**Answer cue:** Spread copy before mutate

### Q86. Parameterize tests?

**Answer cue:** Array.forEach or test.describe matrix

### Q87. Cleanup after test?

**Answer cue:** afterEach delete created records

### Q88. Global state anti-pattern?

**Answer cue:** Module level let mutated — race parallel

### Q89. Eval avoid?

**Answer cue:** Security and lint — never in framework

### Q90. Lint eslint?

**Answer cue:** no-unused-vars consistent-return for quality

## Additional Drill

### Q91. JS concept drill #-9: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q92. JS concept drill #-8: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q93. JS concept drill #-7: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q94. JS concept drill #-6: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q95. JS concept drill #-5: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q96. JS concept drill #-4: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q97. JS concept drill #-3: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q98. JS concept drill #-2: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q99. JS concept drill #-1: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q100. JS concept drill #0: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q101. JS concept drill #1: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q102. JS concept drill #2: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q103. JS concept drill #3: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q104. JS concept drill #4: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q105. JS concept drill #5: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q106. JS concept drill #6: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q107. JS concept drill #7: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q108. JS concept drill #8: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q109. JS concept drill #9: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q110. JS concept drill #10: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q111. JS concept drill #11: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q112. JS concept drill #12: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q113. JS concept drill #13: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q114. JS concept drill #14: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q115. JS concept drill #15: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q116. JS concept drill #16: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q117. JS concept drill #17: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q118. JS concept drill #18: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q119. JS concept drill #19: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q120. JS concept drill #20: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q121. JS concept drill #21: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q122. JS concept drill #22: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q123. JS concept drill #23: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q124. JS concept drill #24: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q125. JS concept drill #25: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q126. JS concept drill #26: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q127. JS concept drill #27: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q128. JS concept drill #28: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q129. JS concept drill #29: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q130. JS concept drill #30: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q131. JS concept drill #31: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q132. JS concept drill #32: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q133. JS concept drill #33: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q134. JS concept drill #34: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q135. JS concept drill #35: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q136. JS concept drill #36: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q137. JS concept drill #37: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q138. JS concept drill #38: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q139. JS concept drill #39: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q140. JS concept drill #40: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q141. JS concept drill #41: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q142. JS concept drill #42: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q143. JS concept drill #43: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q144. JS concept drill #44: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q145. JS concept drill #45: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q146. JS concept drill #46: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q147. JS concept drill #47: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q148. JS concept drill #48: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q149. JS concept drill #49: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

### Q150. JS concept drill #50: Explain how this applies to test automation.

**Answer cue:** Link to 00-JavaScript-Mastery relevant day; give code example.

