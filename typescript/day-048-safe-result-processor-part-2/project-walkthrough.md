# Day 48: Safe Result Processor (Part 2): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program that receives results of unknown shape and routes each one safely: lists, objects with an error or a value, plain values, and missing results. It prints:

```
list of 2
error: timeout
value present
unknown object
plain value: 42
plain value: ok
no result
no result
No result: 2
```

## What you'll learn
- Using `object` as a fence
- Using `{}` for "something that exists"
- Routing an `unknown` value step by step

## Before you start
Create `day48.ts`. Run with `npx tsx day48.ts`.

## Build it, step by step

### Step 1: The incoming results
**Type this:**
```ts
const results: unknown[] = [
  [1, 2],
  { error: "timeout" },
  { value: 3 },
  {},
  42,
  "ok",
  null,
  undefined,
];
```
**You should see:** nothing yet.
**Why:** Anything can arrive, so the list is `unknown[]`.

### Step 2: Plain values
**Type this:**
```ts
function plain(value: {}): string {
  return `plain value: ${String(value)}`;
}
```
**You should see:** nothing yet.
**Why:** The type `{}` means "not `null` and not `undefined`". Numbers and text are fine here.

### Step 3: Objects
**Type this:**
```ts
function summarize(result: object): string {
  if (Array.isArray(result)) {
    return `list of ${result.length}`;
  }
  if ("error" in result && typeof result.error === "string") {
    return `error: ${result.error}`;
  }
  if ("value" in result) {
    return "value present";
  }
  return "unknown object";
}
```
**You should see:** nothing yet.
**Why:** `object` accepts lists and objects but not numbers or text. Inside, you cannot read properties until `in` proves they exist.

### Step 4: The router
**Type this:**
```ts
function handle(input: unknown): string {
  if (input === null || input === undefined) {
    return "no result";
  }
  if (typeof input === "object") {
    return summarize(input);
  }
  return plain(input);
}
```
**You should see:** nothing yet.
**Why:** After the first `if`, `input` is `{}`. After `typeof input === "object"` (with `null` already removed), it is `object`, so it can go to `summarize`. Everything left goes to `plain`.

### Step 5: Process every result
**Type this:**
```ts
for (const result of results) {
  console.log(handle(result));
}
```
**You should see:**
```
list of 2
error: timeout
value present
unknown object
plain value: 42
plain value: ok
no result
no result
```

### Step 6: Count the missing results
**Type this:**
```ts
let missing = 0;
for (const result of results) {
  if (handle(result) === "no result") {
    missing++;
  }
}
console.log("No result:", missing);
```
**You should see:** `No result: 2`

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `unknown` narrows to `{}` after removing `null` and `undefined`, and to `object` after `typeof === "object"`.
- `object` is a fence, and you still check properties with `in`.

## If something breaks
- **`Argument of type '{}' is not assignable to parameter of type 'object'`:** the value could be a number or text. Check `typeof input === "object"` first.
- **`'result' is possibly 'null'`:** remove `null` before you treat the value as an object.
- **`Property 'error' does not exist on type 'object'`:** add `"error" in result` before reading it.
