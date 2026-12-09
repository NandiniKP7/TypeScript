# Day 45: Safe Input Inspector (Part 1): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program that receives a list of values of unknown kind and prints a safe description of each one, then adds up the usable numbers. It prints:

```
"hello" is text with 5 characters
42 is a number
NaN is not a usable number
true is a boolean
undefined is missing
null is empty
empty text
3.5 is a number
Sum of usable numbers: 45.5
```

## What you'll learn
- Taking `unknown` values
- Narrowing with `typeof`
- Using `Number.isFinite()`

## Before you start
Create `day45.ts`. Run with `npx tsx day45.ts`.

Some lines end with `// TEMP`. They are test lines. Keep them while you build, and delete them in Step 5. A first line that starts with `// INSERT BEFORE:` is only a note for you: type the other lines above the line it names.

## Build it, step by step

### Step 1: The incoming values
**Type this:**
```ts
const inputs: unknown[] = ["hello", 42, NaN, true, undefined, null, "", 3.5];
console.log(inputs.length); // TEMP
```
**You should see:** `8`
**Why:** `unknown[]` is a list of values of unknown kind. It can hold anything.

### Step 2: Describe text
**Type this:**
```ts
function inspect(value: unknown): string {
  if (typeof value === "string") {
    if (value.length === 0) {
      return "empty text";
    }
    return `"${value}" is text with ${value.length} characters`;
  }
  return "something else";
}
console.log(inspect("hello")); // TEMP
console.log(inspect("")); // TEMP
```
**You should see:**
```
"hello" is text with 5 characters
empty text
```
**Why:** Inside the `typeof` check, `value` is a `string`, so `.length` is allowed. Remove the check to see `'value' is of type 'unknown'.`, then put it back.

### Step 3: Describe numbers, with the NaN trap
**Type this:**
```ts
// INSERT BEFORE: return "something else";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      return `${value} is not a usable number`;
    }
    return `${value} is a number`;
  }
```
Then add two test lines at the bottom:
```ts
console.log(inspect(42)); // TEMP
console.log(inspect(NaN)); // TEMP
```
**You should see:**
```
42 is a number
NaN is not a usable number
```
**Why:** `typeof NaN` is `"number"`, so `Number.isFinite` is needed to reject it. The checks are in order, and each `return` ends the function.

### Step 4: Booleans, missing and empty
**Type this:**
```ts
// INSERT BEFORE: return "something else";
  if (typeof value === "boolean") {
    return `${value} is a boolean`;
  }
  if (value === undefined) {
    return "undefined is missing";
  }
  if (value === null) {
    return "null is empty";
  }
```
Then add test lines at the bottom:
```ts
console.log(inspect(true)); // TEMP
console.log(inspect(null)); // TEMP
```
**You should see:**
```
true is a boolean
null is empty
```
**Why:** `null` must be checked with `=== null`, because `typeof null` is `"object"`.

### Step 5: Inspect the whole list
Delete every line that ends with `// TEMP`. Then type this at the bottom:
```ts
for (const value of inputs) {
  console.log(inspect(value));
}
```
**You should see:**
```
"hello" is text with 5 characters
42 is a number
NaN is not a usable number
true is a boolean
undefined is missing
null is empty
empty text
3.5 is a number
```
**Why:** The same function handles any value safely, because each branch checks the kind before using the value.

### Step 6: Add up the usable numbers
**Type this:**
```ts
let sum = 0;
for (const value of inputs) {
  if (typeof value === "number" && Number.isFinite(value)) {
    sum += value;
  }
}
console.log("Sum of usable numbers:", sum);
```
**You should see:** `Sum of usable numbers: 45.5`
**Why:** `NaN` is skipped, so the sum stays a real number. `42 + 3.5` is `45.5`.

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `unknown` forces a check before use.
- `typeof` narrows to `string`, `number` and `boolean`.
- Use `Number.isFinite` to reject `NaN` and `Infinity`.

## If something breaks
- **`'value' is of type 'unknown'`:** you used the value outside a `typeof` check. Move the code inside the check.
- **`NaN` in the sum:** add `Number.isFinite(value)` to the condition.
- **`null` described as something else:** check `value === null` before the final `return`.
