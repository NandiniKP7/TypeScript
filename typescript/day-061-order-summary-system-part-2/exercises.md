# Day 61 Exercises: Objects Inside Objects 🪆 — Objects, Part 2

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** real data has layers: an object holds another object, or a list of objects. You read it with a chain of dots and `[index]`, pick objects with a `true/false` property, find the biggest one, and use a loop inside a loop.

**Why it matters at work:** an order has a customer object and a list of items. A loan record has a borrower and a list of documents. Nearly every real record is layered like this.

## Before you start

Create `day61.ts` in your `ts-days` folder (a new file; you reuse the idea from Day 60 of adding up `price * quantity`). Run it with `npx tsx day61.ts` and check types with `npx tsc --noEmit --strict day61.ts`.

Start your file with this data. Copy it exactly:

```ts
const orders = [
  {
    id: 1,
    customer: { name: "Ana", city: "Oslo" },
    shipped: true,
    items: [
      { name: "Pen", price: 2, quantity: 5 },
      { name: "Notebook", price: 4, quantity: 2 },
    ],
  },
  {
    id: 2,
    customer: { name: "Ben", city: "Bergen" },
    shipped: false,
    items: [{ name: "Backpack", price: 35, quantity: 1 }],
  },
  {
    id: 3,
    customer: { name: "Cara", city: "Oslo" },
    shipped: true,
    items: [
      { name: "Lamp", price: 20, quantity: 2 },
      { name: "Pen", price: 2, quantity: 10 },
      { name: "Desk", price: 90, quantity: 1 },
    ],
  },
];
```

## Today's project: Order summary system, part 2

**What it does:** prints one line per order with its customer, item count, total and status, then how many orders are waiting and which order is the largest.

**Requirements**
1. For each order print: `Order <id> (<customer name>, <customer city>): <n> item(s), total <total>, <status>`.
   ```
   INPUT:  order 2 (Ben, Bergen, shipped false, one item: Backpack 35 x 1)
   OUTPUT: Order 2 (Ben, Bergen): 1 item(s), total 35, waiting
   ```
   *Help:* README, "Reach into an object inside an object" and "One line per train, using every layer".
2. `<n>` is the number of items in the order. `<total>` is the sum of `price * quantity` of its items. Each order starts again from 0.
   ```
   INPUT:  order 1 (Pen 2 x 5, Notebook 4 x 2)    OUTPUT: n = 2, total = 10 + 8 = 18
   ```
   *Help:* README, "A loop inside a loop" (the total is created inside the outer loop).
3. `<status>` is `shipped` when `shipped` is true, otherwise `waiting`.
   ```
   INPUT:  shipped: true     OUTPUT: shipped
   INPUT:  shipped: false    OUTPUT: waiting
   ```
   *Help:* README, "A true/false property is already a condition" (also the short `? :` form in "One line per train, using every layer").
4. After the orders, print `Waiting to ship: <count>`, the number of orders that are not shipped.
   ```
   INPUT:  the 3 orders     OUTPUT: Waiting to ship: 1
   ```
   *Help:* README, "Count and filter with a true/false property".
5. Then print `Largest order: <id> with total <total>`, for the order with the biggest total. You need each order's total again, so keep the totals you worked out in requirement 2.
   ```
   INPUT:  totals 18, 35, 150     OUTPUT: Largest order: 3 with total 150
   ```
   *Help:* README, "Find the biggest: keep the id and the number".
6. Work everything out from `orders`. Do not type any result in yourself.

**Expected output** (for the data above)

```
Order 1 (Ana, Oslo): 2 item(s), total 18, shipped
Order 2 (Ben, Bergen): 1 item(s), total 35, waiting
Order 3 (Cara, Oslo): 3 item(s), total 150, shipped
Waiting to ship: 1
Largest order: 3 with total 150
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] The totals are 18, 35 and 150, not 18, 53 and 203 (the total must restart for each order).
- [ ] Change Ben's `shipped` to `true`. Order 2 now says `shipped` and the line is `Waiting to ship: 0`. Change it back afterwards.
- [ ] `npx tsc --noEmit --strict day61.ts` shows no errors.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend your report

Add each challenge **at the bottom of `day61.ts`**, after the `Largest order:` line. Use the same `orders` data unless a challenge gives its own. The output of each challenge appears after the project output.

## Challenge 1: Orders from Oslo
**Goal:** Select objects by a nested property. (README, "Count and filter with a true/false property" shows this pattern.)
**Requirements:** Print `Oslo orders: <count>`, then one line `Order <id> for <customer name>` for each order whose customer city is `"Oslo"`.
```
INPUT:  the 3 orders
OUTPUT: Oslo orders: 2
        Order 1 for Ana
        Order 3 for Cara
```
**Expected output** (after `Largest order: 3 with total 150`):
```
Oslo orders: 2
Order 1 for Ana
Order 3 for Cara
```
<details><summary>Hint 1</summary>The city is inside the customer object of each order. Which orders pass the test? Pick them first, then print.</details>
<details><summary>Hint 2</summary>Shape: `const oslo = orders.filter((o) => o.customer.city === ...);` then `oslo.length`, then a `for...of` loop over `oslo`.</details>

## Challenge 2: Dearest item
**Goal:** Find the largest object inside nested arrays. (README, "Find the biggest item inside nested lists" shows this pattern.)
**Requirements:** Look at every item of every order. Print the item with the highest price as `Dearest item: <name> at <price> (order <id>)`.
```
INPUT:  all items of all orders (highest price: Desk 90, in order 3)
OUTPUT: Dearest item: Desk at 90 (order 3)
```
**Expected output** (after the Challenge 1 lines):
```
Dearest item: Desk at 90 (order 3)
```
<details><summary>Hint 1</summary>You need a loop inside a loop, and a place to remember the best item so far. Which order does the item come from? Keep that too.</details>
<details><summary>Hint 2</summary>Shape: `let dearest = orders[0].items[0];` and `let dearestOrder = orders[0].id;`. In the inner loop: `if (item.price > ...) { dearest = ...; dearestOrder = ...; }`.</details>

## Challenge 3 (stretch): Shipped and waiting money
**Goal:** Use a boolean property to split totals. (README, "Split a total with a true/false property" shows this pattern.)
**Requirements:** Print `Shipped total: <sum>` (the sum of the totals of shipped orders) and `Waiting total: <sum>` (the same for orders not shipped).
```
INPUT:  totals 18 (shipped), 35 (waiting), 150 (shipped)
OUTPUT: Shipped total: 168
        Waiting total: 35
```
**Expected output** (after the Challenge 2 line):
```
Shipped total: 168
Waiting total: 35
```
<details><summary>Hint 1</summary>You need two running sums that start at 0 outside the loops. Work out each order's total, then decide which sum gets it.</details>
<details><summary>Hint 2</summary>Shape: after the inner loop, `if (order.shipped) { ... += total; } else { ... += total; }`.</details>

## Challenge 4 (mini boss, stretch): Class report
**Goal:** Combine a boolean filter, nested arrays and a "largest" search. This challenge uses its own data. (README, "Skip some, average, and find the top" and "Find the biggest item inside nested lists" show these patterns.)
**Requirements:** Add this data (use the name `classes`):
```ts
const classes = [
  { room: "A1", active: true, students: [{ name: "Ana", score: 90 }, { name: "Ben", score: 70 }] },
  { room: "B2", active: false, students: [{ name: "Cara", score: 99 }] },
  { room: "C3", active: true, students: [{ name: "Dan", score: 60 }, { name: "Eve", score: 85 }, { name: "Fay", score: 80 }] },
];
```
Skip classes that are not active. For each active class print `<room>: average <average>`. At the end print `Top student: <name> (<score>)` for the best score among the active classes.
```
INPUT:  room A1 (active, scores 90 and 70)    OUTPUT: A1: average 80
INPUT:  room B2 (not active)                  OUTPUT: nothing printed, and Cara's 99 does not count
```
**Expected output** (after the Challenge 3 lines):
```
A1: average 80
C3: average 75
Top student: Ana (90)
```
<details><summary>Hint 1</summary>Use `continue` for inactive classes (Day 8). Cara's 99 must not count.</details>
<details><summary>Hint 2</summary>Shape: before the loops `let bestName = ""; let bestScore = 0;`. Outer loop: `if (!c.active) { continue; }` and `let sum = 0;`. Inner loop: add to `sum`, and if the score is higher than `bestScore`, update both. After the inner loop: print `sum / c.students.length`.</details>

## When you finish
Paste your `day61.ts` and its output here for review.
