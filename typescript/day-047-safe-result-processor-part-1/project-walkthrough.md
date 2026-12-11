# Day 47: Safe Result Processor (Part 1): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program that halves each number in a list. Odd numbers and unusable numbers fail with an error. The program catches each error, reports it, and keeps going. It prints:

```
[report] Processing 4 inputs
[report] 10 -> 5
[report] 7 failed: Error: 7 is odd
[report] NaN failed: Error: not a usable number
[report] 4 -> 2
[report] Done: 2 ok, 2 failed
```

## What you'll learn
- `void` for reporting
- `never` for a failure helper
- `try` / `catch`

## Before you start
Create `day47.ts`. Run with `npx tsx day47.ts`.

## Build it, step by step

### Step 1: A `void` reporter
**Type this:**
```ts
function report(message: string): void {
  console.log(`[report] ${message}`);
}

const inputs: number[] = [10, 7, NaN, 4];
report(`Processing ${inputs.length} inputs`);
```
**You should see:** `[report] Processing 4 inputs`
**Why:** `report` prints and returns nothing, so its return type is `void`.

### Step 2: A `never` helper
**Type this:**
```ts
function fail(message: string): never {
  throw new Error(message);
}
```
**You should see:** nothing yet.
**Why:** `fail` always throws, so it never returns. Its return type is `never`.

### Step 3: A function that can fail
**Type this:**
```ts
function half(n: number): number {
  if (!Number.isFinite(n)) {
    fail("not a usable number");
  }
  if (n % 2 !== 0) {
    fail(`${n} is odd`);
  }
  return n / 2;
}
```
**You should see:** nothing yet.
**Why:** `half` has no `return` after the `fail` calls, and the compiler is happy: it knows `fail` does not come back. `%` gives the remainder (day 1), so `n % 2 !== 0` means odd.

### Step 4: Run it safely
**Type this:**
```ts
let ok = 0;
let failed = 0;
for (const n of inputs) {
  try {
    const result = half(n);
    report(`${n} -> ${result}`);
    ok++;
  } catch (error) {
    report(`${n} failed: ${String(error)}`);
    failed++;
  }
}
```
**You should see:**
```
[report] 10 -> 5
[report] 7 failed: Error: 7 is odd
[report] NaN failed: Error: not a usable number
[report] 4 -> 2
```
**Why:** When `half` throws, the program jumps to `catch`, reports the failure and goes on to the next number.

### Step 5: Summary
**Type this:**
```ts
report(`Done: ${ok} ok, ${failed} failed`);
```
**You should see:** `[report] Done: 2 ok, 2 failed`

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `void` for something that does a job, `never` for something that always fails.
- `try` / `catch` lets the program keep going after a failure.

## If something breaks
- **`A function returning 'never' cannot have a reachable end point`:** make sure `fail` always throws.
- **`Function lacks ending return statement and return type does not include 'undefined'`:** `fail` must be declared with `: never`, otherwise the compiler does not know it stops.
- **The program crashes with `Error: ...`:** the `throw` is outside a `try`. Move the call inside.
