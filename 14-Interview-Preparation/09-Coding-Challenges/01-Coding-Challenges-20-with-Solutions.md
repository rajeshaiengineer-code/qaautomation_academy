# Coding Challenges (20) with Solutions

**JavaScript foundation:** [00-JavaScript-Mastery](../../00-JavaScript-Mastery/README.md)

## Challenge 1 — CC-01: Reverse a string

**Problem:** Implement `Reverse a string` in JavaScript suitable for test utilities.

**Notes:** JS warm-up

<details>
<summary>Solution</summary>

```javascript
function reverse(s){ return s.split('').reverse().join(''); }
```

</details>

## Challenge 2 — CC-02: FizzBuzz 1-100

**Problem:** Implement `FizzBuzz 1-100` in JavaScript suitable for test utilities.

**Notes:** Loop modulo

<details>
<summary>Solution</summary>

```javascript
for(let i=1;i<=100;i++){ let o=''; if(i%3===0)o+='Fizz'; if(i%5===0)o+='Buzz'; console.log(o||i);}
```

</details>

## Challenge 3 — CC-03: Palindrome check

**Problem:** Implement `Palindrome check` in JavaScript suitable for test utilities.

**Notes:** String normalize

<details>
<summary>Solution</summary>

```javascript
function isPal(s){ const t=s.toLowerCase().replace(/\W/g,''); return t===t.split('').reverse().join(''); }
```

</details>

## Challenge 4 — CC-04: Find duplicate in array

**Problem:** Implement `Find duplicate in array` in JavaScript suitable for test utilities.

**Notes:** indexOf ON2

<details>
<summary>Solution</summary>

```javascript
function dup(a){ return a.find((x,i)=>a.indexOf(x)!==i); }
```

</details>

## Challenge 5 — CC-05: Two sum indices

**Problem:** Implement `Two sum indices` in JavaScript suitable for test utilities.

**Notes:** Hash map

<details>
<summary>Solution</summary>

```javascript
function twoSum(nums,t){ const m=new Map(); for(let i=0;i<nums.length;i++){ const c=t-nums[i]; if(m.has(c)) return [m.get(c),i]; m.set(nums[i],i);} }
```

</details>

## Challenge 6 — CC-06: Flatten nested array

**Problem:** Implement `Flatten nested array` in JavaScript suitable for test utilities.

**Notes:** Recursion reduce

<details>
<summary>Solution</summary>

```javascript
function flat(a){ return a.reduce((acc,v)=> acc.concat(Array.isArray(v)?flat(v):v),[]); }
```

</details>

## Challenge 7 — CC-07: Count vowels

**Problem:** Implement `Count vowels` in JavaScript suitable for test utilities.

**Notes:** Filter spread

<details>
<summary>Solution</summary>

```javascript
function vowels(s){ return [...s.toLowerCase()].filter(c=>'aeiou'.includes(c)).length; }
```

</details>

## Challenge 8 — CC-08: Async delay helper

**Problem:** Implement `Async delay helper` in JavaScript suitable for test utilities.

**Notes:** Promise QA waits not prod tests

<details>
<summary>Solution</summary>

```javascript
const delay = ms => new Promise(r=>setTimeout(r,ms));
```

</details>

## Challenge 9 — CC-09: Parse env boolean

**Problem:** Implement `Parse env boolean` in JavaScript suitable for test utilities.

**Notes:** Config pattern

<details>
<summary>Solution</summary>

```javascript
function envBool(k){ return process.env[k]==='true'; }
```

</details>

## Challenge 10 — CC-10: Unique emails generator

**Problem:** Implement `Unique emails generator` in JavaScript suitable for test utilities.

**Notes:** Parallel safe data

<details>
<summary>Solution</summary>

```javascript
function email(i){ return `qa+${Date.now()}_${i}@test.com`; }
```

</details>

## Challenge 11 — CC-11: Assert deep equal objects

**Problem:** Implement `Assert deep equal objects` in JavaScript suitable for test utilities.

**Notes:** Simple compare

<details>
<summary>Solution</summary>

```javascript
function eq(a,b){ return JSON.stringify(a)===JSON.stringify(b); }
```

</details>

## Challenge 12 — CC-12: Retry async fn 3 times

**Problem:** Implement `Retry async fn 3 times` in JavaScript suitable for test utilities.

**Notes:** API flake caution

<details>
<summary>Solution</summary>

```javascript
async function retry(fn,n=3){ for(let i=0;i<n;i++){ try{return await fn();}catch(e){ if(i===n-1)throw e; }} }
```

</details>

## Challenge 13 — CC-13: CSV line to object

**Problem:** Implement `CSV line to object` in JavaScript suitable for test utilities.

**Notes:** Data driven

<details>
<summary>Solution</summary>

```javascript
function parseLine(line,headers){ return Object.fromEntries(headers.map((h,i)=>[h,line.split(',')[i]])); }
```

</details>

## Challenge 14 — CC-14: Filter tests by tag

**Problem:** Implement `Filter tests by tag` in JavaScript suitable for test utilities.

**Notes:** Runner helper

<details>
<summary>Solution</summary>

```javascript
function byTag(tests,tag){ return tests.filter(t=>t.tags.includes(tag)); }
```

</details>

## Challenge 15 — CC-15: Slugify filename

**Problem:** Implement `Slugify filename` in JavaScript suitable for test utilities.

**Notes:** Screenshot names

<details>
<summary>Solution</summary>

```javascript
function slug(s){ return s.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,''); }
```

</details>

## Challenge 16 — CC-16: Merge page objects list

**Problem:** Implement `Merge page objects list` in JavaScript suitable for test utilities.

**Notes:** Composition

<details>
<summary>Solution</summary>

```javascript
function mergePages(...pages){ return Object.assign({},...pages); }
```

</details>

## Challenge 17 — CC-17: Validate JSON file

**Problem:** Implement `Validate JSON file` in JavaScript suitable for test utilities.

**Notes:** Test data load

<details>
<summary>Solution</summary>

```javascript
function loadJson(p){ return JSON.parse(require('fs').readFileSync(p,'utf8')); }
```

</details>

## Challenge 18 — CC-18: Pick random item

**Problem:** Implement `Pick random item` in JavaScript suitable for test utilities.

**Notes:** Fuzz data

<details>
<summary>Solution</summary>

```javascript
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
```

</details>

## Challenge 19 — CC-19: Chunk array for shards

**Problem:** Implement `Chunk array for shards` in JavaScript suitable for test utilities.

**Notes:** Parallel split

<details>
<summary>Solution</summary>

```javascript
function chunk(a,n){ const size=Math.ceil(a.length/n); return Array.from({length:n},(_,i)=>a.slice(i*size,(i+1)*size)); }
```

</details>

## Challenge 20 — CC-20: Debounce click helper

**Problem:** Implement `Debounce click helper` in JavaScript suitable for test utilities.

**Notes:** UI event pattern

<details>
<summary>Solution</summary>

```javascript
function debounce(fn,ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a),ms); }; }
```

</details>

