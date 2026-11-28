# Day 33: Pricing Engine, Part 1: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A function that applies any pricing rule, passed in as a callback, to a list of prices:

```
Original: 100, 250, 40
Student discount: 90, 225, 36
Tax 20%: 120, 300, 48
Coupon 50 off: 50, 200, 0
Student then coupon: 40, 175, 0
```

## What you'll learn
- Passing functions as arguments (callbacks)
- Typing a callback parameter
- Using a callback inside a loop

## Before you start
Create `day33.ts`. Run with `npx tsx day33.ts`.

## Build it, step by step

### Step 1: The callback type
**Type this:**
```ts
type PriceRule = (price: number) => number;
```
**You should see:** nothing yet.
**Why:** every pricing rule takes one price and returns a new price. We name that shape so we can reuse it.

### Step 2: Three rules
**Type this:**
```ts
function studentDiscount(price: number): number {
  return price * 0.9;
}

function addTax(price: number): number {
  return price * 1.2;
}

function couponFifty(price: number): number {
  if (price < 50) {
    return 0;
  }
  return price - 50;
}
```
**Why:** each rule is its own small function. `couponFifty` returns 0 for cheap prices so a price is never negative.

### Step 3: The engine
**Type this:**
```ts
function applyRule(prices: number[], rule: PriceRule): number[] {
  const result: number[] = [];
  for (const price of prices) {
    result.push(rule(price));
  }
  return result;
}
```
**Why:** `applyRule` does not know which rule it gets. It loops, calls `rule(price)` for each price and collects the answers in a new array. The original array is not changed.

### Step 4: Original and student discount
**Type this:**
```ts
const prices: number[] = [100, 250, 40];

console.log("Original:", prices.join(", "));
console.log("Student discount:", applyRule(prices, studentDiscount).join(", "));
```
**You should see:**
```
Original: 100, 250, 40
Student discount: 90, 225, 36
```
**Why:** `studentDiscount` is passed **without parentheses**. `applyRule` calls it three times, once per price. `.join(", ")` turns an array into text.

### Step 5: The other two rules
**Type this:**
```ts
console.log("Tax 20%:", applyRule(prices, addTax).join(", "));
console.log("Coupon 50 off:", applyRule(prices, couponFifty).join(", "));
```
**You should see:**
```
Tax 20%: 120, 300, 48
Coupon 50 off: 50, 200, 0
```
**Why:** same engine, different callback, different behavior.

### Step 6: Two rules in a row
**Type this:**
```ts
const afterStudent = applyRule(prices, studentDiscount);
const afterCoupon = applyRule(afterStudent, couponFifty);
console.log("Student then coupon:", afterCoupon.join(", "));
```
**You should see:** `Student then coupon: 40, 175, 0`
**Why:** the output of one `applyRule` is the input of the next. Prices become `90, 225, 36`, then the coupon gives `40, 175, 0`.

## Check yourself
Five lines of output, matching the top of this page. The order of rules matters: try swapping them and see what changes.

## Recap
- A callback is a function passed as an argument.
- `rule: PriceRule` types the callback parameter.
- Pass the function itself, with no parentheses.
- The receiving function calls the callback, here once per price.

## If something breaks
- **TS2554 "Expected 1 arguments, but got 0":** you wrote `studentDiscount()` with parentheses. Remove them.
- **TS2345 "not assignable to parameter of type PriceRule":** the function you passed has a different shape (wrong parameters or return type).
- **Output shows `NaN`:** a rule function is missing its `return`, or the prices array contains text.
