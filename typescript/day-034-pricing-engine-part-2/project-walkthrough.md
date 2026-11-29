# Day 34: Pricing Engine, Part 2: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A pricing engine that uses inline arrow callbacks and a step-by-step pipeline:

```
Original: 100, 250, 40, 80
10% off: 90, 225, 36, 72
Minus 15: 85, 235, 25, 65
Big items 20% off: 100, 200, 40, 80
Coupon 10 off: 90, 240, 30, 70
Service fee 50%: 135, 360, 45, 105
Shipping 5: 140, 365, 50, 110
```

## What you'll learn
- Arrow callbacks written inline
- Two callbacks in one function
- Running a list of callbacks in order

## Before you start
Create `day34.ts`. Run with `npx tsx day34.ts`.

## Build it, step by step

### Step 1: Types and the first engine function
**Type this:**
```ts
type PriceRule = (price: number) => number;
type PriceTest = (price: number) => boolean;

function applyRule(prices: number[], rule: PriceRule): number[] {
  const result: number[] = [];
  for (const price of prices) {
    result.push(rule(price));
  }
  return result;
}
```
**Why:** two callback shapes: a rule changes a price, a test answers yes or no.

### Step 2: The data and two inline rules
**Type this:**
```ts
const prices: number[] = [100, 250, 40, 80];

console.log("Original:", prices.join(", "));
console.log("10% off:", applyRule(prices, (price) => price * 0.9).join(", "));
console.log("Minus 15:", applyRule(prices, (price) => price - 15).join(", "));
```
**You should see:**
```
Original: 100, 250, 40, 80
10% off: 90, 225, 36, 72
Minus 15: 85, 235, 25, 65
```
**Why:** each arrow is written right in the call. TypeScript knows `price` is a number because `applyRule` expects a `PriceRule`.

### Step 3: `applyIf` with two callbacks
**Type this under `applyRule`:**
```ts
function applyIf(prices: number[], test: PriceTest, rule: PriceRule): number[] {
  const result: number[] = [];
  for (const price of prices) {
    if (test(price)) {
      result.push(rule(price));
    } else {
      result.push(price);
    }
  }
  return result;
}
```
**Why:** `test` decides which prices to change and `rule` decides how. A price that fails the test is copied as it is, so the new array has the same length as the old one.

### Step 4: Use it
**Type this at the bottom:**
```ts
console.log(
  "Big items 20% off:",
  applyIf(prices, (price) => price > 100, (price) => price * 0.8).join(", ")
);
```
**You should see:** `Big items 20% off: 100, 200, 40, 80`
**Why:** only 250 is above 100, so only it changes (250 times 0.8 is 200).

### Step 5: Build the pipeline
**Type this:**
```ts
const pipeline: { label: string; rule: PriceRule }[] = [
  { label: "Coupon 10 off", rule: (price) => price - 10 },
  { label: "Service fee 50%", rule: (price) => price * 1.5 },
  { label: "Shipping 5", rule: (price) => price + 5 },
];
```
**Why:** the rules are stored in an array, in the order they should run. Each one is an inline arrow inside an object.

### Step 6: Run the pipeline
**Type this:**
```ts
let current: number[] = prices;
for (const step of pipeline) {
  current = applyRule(current, step.rule);
  console.log(step.label + ":", current.join(", "));
}
```
**You should see:**
```
Coupon 10 off: 90, 240, 30, 70
Service fee 50%: 135, 360, 45, 105
Shipping 5: 140, 365, 50, 110
```
**Why:** `current` starts as the original prices. Each step replaces it with a new list that is the result of one rule. The original `prices` array is never changed.

## Check yourself
Seven lines of output. Try reordering the pipeline: the totals change, because each step works on the result of the one before.

## Recap
- Inline arrows `(price) => price * 0.9` are callbacks without names.
- `applyIf` takes two callbacks: a test and a rule.
- A list of rules can be run in order with a loop.
- Each `applyRule` returns a new array, so the original stays safe.

## If something breaks
- **TS2345 mentioning `void`:** an arrow with `{ }` has no `return`. Add one, or remove the braces.
- **`current` never changes:** check that you write `current = applyRule(...)`, not just `applyRule(...)`.
- **Output shows `undefined` for a rule:** a pipeline object has a misspelled property name (`rule`, `label`).
