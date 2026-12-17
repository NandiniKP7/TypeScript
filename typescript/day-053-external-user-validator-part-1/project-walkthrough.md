# Day 53: External User Validator (Part 1): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
Data comes from outside the program, so it is `unknown`. This first part builds a toolbox of guards, and uses them to sort a mixed list into texts, numbers and flags, and to count the rejects. It prints:

```
Texts: Ana, a@x.com
Numbers: 31, 200
Flags: true
Rejected: 3
Upper texts: ANA, A@X.COM
Number sum: 231
```

## What you'll learn
- Writing type predicates
- Reusing guards with `filter`
- Why guards produce correctly typed lists

## Before you start
Create `day53.ts`. Run with `npx tsx day53.ts`.

## Build it, step by step

### Step 1: The incoming values
**Type this:**
```ts
const incoming: unknown[] = ["Ana", 31, "a@x.com", true, "", NaN, null, 200];
```
**You should see:** nothing yet.
**Why:** This is data we do not control, so the type is `unknown[]`.

### Step 2: Guards for text
**Type this:**
```ts
function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}
```
**You should see:** nothing yet.
**Why:** It says: if this returns `true`, the value is a `string`. It also rejects text made only of spaces (day 13).

### Step 3: Guards for numbers and booleans
**Type this:**
```ts
function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}
```
**You should see:** nothing yet.
**Why:** `Number.isFinite` rejects `NaN` and `Infinity`.

### Step 4: Sort the values with `filter`
**Type this:**
```ts
const texts: string[] = incoming.filter(isNonEmptyString);
const numbers: number[] = incoming.filter(isFiniteNumber);
const flags: boolean[] = incoming.filter(isBoolean);

console.log("Texts:", texts.join(", "));
console.log("Numbers:", numbers.join(", "));
console.log("Flags:", flags.join(", "));
```
**You should see:**
```
Texts: Ana, a@x.com
Numbers: 31, 200
Flags: true
```
**Why:** Because the guards have a type predicate, each result is a correctly typed list, with no cast. Replace a guard's return type with `boolean` to see the compile error, then put it back.

### Step 5: Count the rejects
**Type this:**
```ts
const rejected = incoming.length - texts.length - numbers.length - flags.length;
console.log("Rejected:", rejected);
```
**You should see:** `Rejected: 3`
**Why:** The empty text, `NaN` and `null` fit no guard.

### Step 6: Use the typed lists
**Type this:**
```ts
const upper = texts.map((text) => text.toUpperCase());
console.log("Upper texts:", upper.join(", "));

let sum = 0;
for (const n of numbers) {
  sum += n;
}
console.log("Number sum:", sum);
```
**You should see:**
```
Upper texts: ANA, A@X.COM
Number sum: 231
```
**Why:** `text.toUpperCase()` is allowed because `texts` is a `string[]`. Without the guards it would be `unknown[]`.

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- A type predicate (`value is string`) lets a function narrow.
- Reusable guards turn `unknown[]` into typed lists with `filter`.

## If something breaks
- **`Type 'unknown[]' is not assignable to type 'string[]'`:** the guard's return type is `boolean`. Change it to `value is string`.
- **`Cannot find parameter 'v'`:** the name before `is` must match the parameter name.
- **`Type 'string' is not assignable to type 'boolean'`:** the guard body must return `true` or `false`.
