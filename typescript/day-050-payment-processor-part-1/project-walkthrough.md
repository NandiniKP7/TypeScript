# Day 50: Payment Processor (Part 1): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
Payment amounts arrive as numbers or as messy text. The program turns each into a usable amount, or reports it as invalid, and totals the valid ones. It prints:

```
[25] -> 25
[30.50] -> 30.5
[$12] -> 12
[ 7 ] -> 7
[abc] -> invalid
[-5] -> invalid
[] -> invalid
[0] -> invalid
Valid total: 74.5
Invalid: 4
```

## What you'll learn
- Narrowing a union with `typeof`
- Early returns and `&&` in conditions
- Returning `number | null` for "usable amount or nothing"

## Before you start
Create `day50.ts`. Run with `npx tsx day50.ts`.

Lines that end with `// TEMP` are test lines. Delete them in Step 4.

## Build it, step by step

### Step 1: Amounts that are numbers
**Type this:**
```ts
function toAmount(raw: string | number): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) && raw > 0 ? raw : null;
  }
  return null;
}
console.log(toAmount(25)); // TEMP
console.log(toAmount(-5)); // TEMP
```
**You should see:**
```
25
null
```
**Why:** In the `typeof` check, `raw` is a `number`. A usable amount is finite and above zero. Anything else gives `null`.

### Step 2: Amounts that are text
**Type this:**
```ts
// REPLACE LAST: return null;
  const cleaned = raw.trim().replace("$", "");
  if (cleaned === "") {
    return null;
  }
  const parsed = Number(cleaned);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
```
This replaces the last `return null;` line of the function (the one at the very end). The first line above is only a note, do not type it.

Then add test lines at the bottom:
```ts
console.log(toAmount(" 7 ")); // TEMP
console.log(toAmount("$12")); // TEMP
console.log(toAmount("abc")); // TEMP
```
**You should see:**
```
7
12
null
```
**Why:** After the `if` returns, `raw` can only be a `string`, so `trim` and `replace` are allowed. `replace("$", "")` removes the dollar sign (day 11). The function now ends with `return parsed;`.

### Step 3: Try breaking it
Temporarily add this line as the very first line inside `toAmount`, then run `npx tsc --noEmit --strict day50.ts`:
```text
const early = raw.trim();
```
**You should see:** `Property 'trim' does not exist on type 'string | number'.` and then `Property 'trim' does not exist on type 'number'.`
**Why:** Before the check, `raw` could still be a number, and numbers have no `trim`. Delete the line again.

### Step 4: Run the whole list
Delete every line that ends with `// TEMP`. Then type this at the bottom:
```ts
const raws: (string | number)[] = [25, "30.50", "$12", " 7 ", "abc", -5, "", 0];
let total = 0;
let invalid = 0;
for (const raw of raws) {
  const amount = toAmount(raw);
  if (amount === null) {
    console.log(`[${raw}] -> invalid`);
    invalid++;
  } else {
    console.log(`[${raw}] -> ${amount}`);
    total += amount;
  }
}
```
**You should see:**
```
[25] -> 25
[30.50] -> 30.5
[$12] -> 12
[ 7 ] -> 7
[abc] -> invalid
[-5] -> invalid
[] -> invalid
[0] -> invalid
```
**Why:** `toAmount` returns `number | null`. The `=== null` check narrows `amount` to `number` in the `else` branch, so `total += amount` is safe.

### Step 5: The summary
**Type this:**
```ts
console.log(`Valid total: ${total}`);
console.log(`Invalid: ${invalid}`);
```
**You should see:**
```
Valid total: 74.5
Invalid: 4
```

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `typeof` narrows a union, and an early `return` removes a type from the rest.
- A function that may fail can return `number | null`, and the caller narrows it.

## If something breaks
- **`Property 'trim' does not exist on type 'string | number'`:** the code is above or outside the `typeof` check.
- **`Object is possibly 'null'` / `'amount' is possibly 'null'`:** check `amount === null` before `total += amount`.
- **`Function lacks ending return statement`:** every path must return. Check the end of `toAmount`.
