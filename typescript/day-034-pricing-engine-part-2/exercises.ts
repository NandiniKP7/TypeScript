// Day 34 Exercises: Pricing Engine, part 2
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day34-exercises.ts

// ============================================================
// MAIN PROJECT: Pricing Engine, part 2
// ============================================================
// Goal: change a list of prices using callbacks written inline
// (arrow functions). Do NOT write separate named rule functions.
//
// General rules
// - Both functions below return a NEW array. The original is never changed.
// - Use these prices: [100, 250, 40, 80]
// - Every line in Part 2 starts from the ORIGINAL prices.
//   Only the pipeline in Part 3 chains steps together.
//
// ------------------------------------------------------------
// PART 1: Write two functions
// ------------------------------------------------------------
// 1. applyRule(prices, rule)
//    - prices: an array of numbers.
//    - rule:   a callback that takes ONE price and returns the NEW price.
//    - Applies the rule to EVERY price.
//    - Returns a new array with the new prices.
//
//    Example: prices [100, 250], rule "10% off" -> [90, 225]
//

type Calc = (n: number) => number;
function applyRule(prices: number[], rule: Calc): number[] {
  let result: number[] = [];
  for (let i = 0; i < prices.length; i++) {
    result.push(rule(prices[i]));
  }
  return result;
}
const prices = [100, 250, 40, 80];
console.log(applyRule(prices, (n) => n - (n * 10) / 100));

// 2. applyIf(prices, test, rule)
//    - prices: an array of numbers.
//    - test:   a callback that takes ONE price and returns true or false.
//              It answers: "Should this price be changed?"
//    - rule:   a callback that takes ONE price and returns the NEW price.
//              It answers: "What is the new price?"
//    - For each price:
//        test returns true  -> use the rule's result
//        test returns false -> keep the original price
//    - Returns a new array.
//
//    Example: test "above 100", rule "20% off"
//      Price | Above 100? | Result
//      100   | false      | 100 (kept)
//      250   | true       | 200 (rule applied)
//      40    | false      | 40  (kept)
//      80    | false      | 80  (kept)
//    Returns [100, 200, 40, 80]
//
//    Note: "above 100" means strictly greater, so 100 itself is kept.
type Op = (n: number) => boolean;
function applyIf(prices: number[], test: Op, rule: Calc): number[] {
  const result: number[] = [];
  for (let i = 0; i < prices.length; i++) {
    if (test(prices[i])) {
      result.push(rule(prices[i]));
    } else {
      result.push(prices[i]);
    }
  }
  return result;
}
// ------------------------------------------------------------
// PART 2: Print these lines (each starts from the original prices)
// ------------------------------------------------------------
// - Original
// - 10% off: every price times 0.9
// - Minus 15: every price minus 15
// - Big items 20% off: only prices above 100, price times 0.8
//

console.log(applyRule(prices, (n) => n - (n * 10) / 100));
console.log(applyRule(prices, (n) => n - (n - 15)));
console.log(
  applyRule(prices, (n) => {
    if (n > 100) {
      return n - (n * 20) / 100;
    } else {
      return n;
    }
  }),
);
// ------------------------------------------------------------
// PART 3: Pipeline
// ------------------------------------------------------------
// A pipeline applies steps one after another. The result of one step
// becomes the input of the next step.
//
// Make an array called pipeline. Each item is an object with:
//   label: the name of the step (text)
//   rule:  the callback for that step
//
// Steps, in this order:
//   Coupon 10 off    -> minus 10
//   Service fee 50%  -> times 1.5
//   Shipping 5       -> plus 5
//
// Start from the original prices, apply each step to the result of the
// previous step, and print the list after each step:
//
//   Step             | Prices after the step
//   Original         | 100, 250, 40, 80
//   Coupon 10 off    | 90, 240, 30, 70
//   Service fee 50%  | 135, 360, 45, 105
//   Shipping 5       | 140, 365, 50, 110
//

const pipeline: { label: string; rule: Calc }[] = [
    { label: "Coupon 10 off", rule: (n) => n - 10 },
    {label:"Service fee 50%", rule:(n) => n*1.5},
   { label: "Shipping 5", rule: (n) => n+5},
];
console.log(applyRule(pipeline[],))
// ------------------------------------------------------------
// TODO: Define everything, then print:
// -----------------------------------------------------------
// Original: 100, 250, 40, 80
// 10% off: 90, 225, 36, 72
// Minus 15: 85, 235, 25, 65
// Big items 20% off: 100, 200, 40, 80
// Coupon 10 off: 90, 240, 30, 70
// Service fee 50%: 135, 360, 45, 105
// Shipping 5: 140, 365, 50, 110

console.log(applyRule(prices, (n) => n - (n * 10) / 100));
console.log(applyRule(prices, (n) => n - (n - 15)));
console.log(
  applyRule(prices, (n) => {
    if (n > 100) {
      return n - (n * 20) / 100;
    } else {
      return n;
    }
  }),
);
// ============================================================
// CHALLENGE 1: Inline Changes
// ============================================================
// Goal: Write arrow callbacks in place.
// Write transformAll(numbers, change) (no map).
// Call it three times on [1, 2, 3, 4] with inline arrows:
// double, plus 1, and square.
//
// TODO: Define transformAll, then print:
// 2, 4, 6, 8
// 2, 3, 4, 5
// 1, 4, 9, 16

type calcOP = (n: number) => number;

function transformAll(vals: number[], change: calcOP): number[] {
  const result: number[] = [];
  for (const v of vals) {
    result.push(change(v));
  }
  return result;
}
console.log(transformAll([1, 2, 3, 4], (n) => n * n).join(","));

console.log(
  transformAll([1, 2, 3, 4], (n) => {
    return n + 1;
  }).join(", "),
);

console.log(transformAll([1, 2, 3, 4], (n) => n * 2).join(", "));
// ============================================================
// CHALLENGE 2: Keep If
// ============================================================
// Goal: An inline callback that returns boolean.
// Write keepIf(numbers, test) that returns a new array with only the
// numbers that pass the test (no filter).
// On [4, 15, 8, 25, 12, 35] print: numbers above 10, even numbers,
// and numbers that end in 5.
//
// TODO: Define keepIf, then print:
// 15, 25, 12, 35
// 4, 8, 12
// 15, 25, 35
type filterResult = (n: number) => boolean;

function keepIf(numbers: number[], test: filterResult): number[] {
  const result: number[] = [];

  for (let i = 0; i < numbers.length; i++) {
    if (test(numbers[i])) {
      result.push(numbers[i]);
    }
  }
  return result;
}
const vals = [4, 15, 8, 25, 12, 35];
console.log(keepIf(vals, (n) => n > 10).join(","));
console.log(keepIf(vals, (n) => n % 2 == 0).join(", "));
console.log(keepIf(vals, (n) => n % 10 === 5).join(", "));

// ============================================================
// CHALLENGE 3: Callbacks and Variables (OPTIONAL STRETCH)
// ============================================================
// Goal: Use outside variables, and a long arrow body.
// Use a function applyAll(numbers, change) on the prices [30, 60, 90].
//   - With let discount = 5, subtract discount from each price. Print.
//     Then set discount = 20 and run the same arrow again
//     (write it again) and print.
//   - With const limit = 50, use a long-body arrow (with { }) so that
//     prices above limit become limit, and others stay the same.
//
// TODO: Define applyAll, then print:
// 25, 55, 85
// 10, 40, 70
// 30, 50, 50

// ============================================================
// CHALLENGE 4: Item Reports (OPTIONAL STRETCH)
// ============================================================
// Goal: Callbacks with objects, strings and numbers.
//
// Use this type and data:
//
// type Item = { name: string; price: number };
// const items: Item[] = [
//   { name: "Pen", price: 3 },
//   { name: "Book", price: 12 },
//   { name: "Lamp", price: 25 },
// ];
//
// describeItems(items, describe): calls describe(item) for each item
//   and returns an array of strings. Use it with an inline arrow that
//   makes "Pen costs $3". Print each line.
// sumBy(items, getAmount): adds up getAmount(item) for every item.
//   Print three totals: all prices, the prices of items above 10 only
//   (use a long-body arrow that returns 0 for cheap items), and the
//   total number of letters in all the names.
//
// TODO: Define everything, then print:
// Pen costs $3
// Book costs $12
// Lamp costs $25
// Total: 40
// Over $10: 37
// Name letters: 11
