# Day 60 Exercises: What's in the Basket? 🛒 — Objects, Part 1

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** an **object** groups values that belong to one thing and gives each value a name. You read a value with a dot, change it with `=`, keep many objects in an array, and calculate totals from their properties with a loop.

**Why it matters at work:** almost all real data (a user, an order, a record) is an object, and most of it arrives as a list of objects. If you can read, change and total them, you can work with almost any data.

## Before you start

Create `day60.ts` in your `ts-days` folder. Run it with `npx tsx day60.ts` and check types with `npx tsc --noEmit --strict day60.ts`.

Start your file with this data. Copy it exactly:

```ts
const items = [
  { name: "Notebook", price: 4, quantity: 3 },
  { name: "Pen", price: 2, quantity: 10 },
  { name: "Backpack", price: 35, quantity: 1 },
];
```

## Today's project: Order Summary System, part 1

**What it does:** prints each line total and the order total, then changes one quantity and prints the new total.

**Requirements**
1. For each item print `<name>: <quantity> x <price> = <line total>`, where the line total is `price * quantity`.
   ```
   INPUT:  { name: "Notebook", price: 4, quantity: 3 }    OUTPUT: Notebook: 3 x 4 = 12
   INPUT:  { name: "Backpack", price: 35, quantity: 1 }   OUTPUT: Backpack: 1 x 35 = 35
   ```
   *Help:* README, "Loop over the objects" and "Calculate from properties".
2. After the lines print `Total: <sum of the line totals>`. (12 + 20 + 35 = 67.)
   *Help:* README, "Total a whole list: the running total".
3. Change the quantity of the Pen (`items[1]`) to 5 by assigning to the property. Do not change the data at the top.
   *Help:* README, "Change a property" and "An array of objects".
4. Print `After change:` and then `Total: <new total>`, worked out again from the items. (12 + 10 + 35 = 57.)
   *Help:* README, "Change a property, then calculate again".
5. Work every number out from `items`. Do not type results in yourself.

**Expected output** (for the data above)

```
Notebook: 3 x 4 = 12
Pen: 10 x 2 = 20
Backpack: 1 x 35 = 35
Total: 67
After change:
Total: 57
```

**Check yourself**
- [ ] The output matches exactly, and `tsc` shows no errors.
- [ ] Change the Notebook price to 5 in the data. The first line becomes `Notebook: 3 x 5 = 15`, the first total `Total: 70` and the second `Total: 60`. Change it back afterwards.
- [ ] Only one line of code changes the quantity of the Pen.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend the order

Add each challenge at the bottom of `day60.ts`, after the second `Total:` line, using the same `items` (the Pen quantity is 5 at that point) unless the challenge gives other data. The output of each challenge appears after the project output.

## Challenge 1: Units
**Goal:** Add up one property over a list of objects.
**Requirements:** (README, "Total a whole list: the running total" shows this pattern.) Print `Units: <sum of the quantities of all items>`. (Now the quantities are 3, 5 and 1.)
**Expected output** (after the second `Total: 57`):
```
Units: 9
```
<details><summary>Hint 1</summary>A running total that starts at 0, like the order total, but adding a different property.</details>
<details><summary>Hint 2</summary>Shape: `let units = 0;`, a `for...of` loop, and `units += item.quantity;`.</details>

## Challenge 2: Add an item
**Goal:** Put a new object into the list.
**Requirements:** (README, "Add a new object to the list" shows this pattern.) Add the object `{ name: "Eraser", price: 1, quantity: 4 }` to the end of `items`. Then print `Lines: <number of items>` and `Total: <order total>`, worked out again.
**Expected output** (after the `Units:` line):
```
Lines: 4
Total: 61
```
<details><summary>Hint 1</summary>An array method from day 14 adds one element at the end.</details>
<details><summary>Hint 2</summary>Shape: `items.push({ ... });`, then `items.length` and a loop like before.</details>

## Challenge 3 (stretch): Cart totals
**Goal:** Total two different things in one loop. Use this new data in the same file.
**Requirements:** (README, "Two totals in one loop" shows this pattern.) Store `[{ name: "Apple", price: 1.5, quantity: 4 }, { name: "Bread", price: 3, quantity: 2 }, { name: "Milk", price: 2.25, quantity: 1 }]` in a new variable `cart`. Print `Items: <sum of quantities>` and `Total: <total price>`.
**Expected output** (after Challenge 2):
```
Items: 7
Total: 14.25
```
<details><summary>Hint 1</summary>You need two running totals that start at 0 before the loop.</details>
<details><summary>Hint 2</summary>Inside the loop: add `line.quantity` to one and `line.price * line.quantity` to the other.</details>

## Challenge 4 (mini boss, stretch): Fix the orders
**Goal:** Change properties inside a list, then recalculate. Use this new data in the same file.
**Requirements:** (README, "Change a property, then calculate again" shows this pattern.) Store `[{ id: 101, price: 20, quantity: 2 }, { id: 102, price: 5, quantity: 4 }, { id: 103, price: 12, quantity: 3 }]` in a new variable `orders`. Change the quantity of order 102 to 10, and the price of order 103 to 10. Then print `Order <id>: <total>` for each order and `Total: <grand total>`.
**Expected output** (after Challenge 3):
```
Order 101: 40
Order 102: 50
Order 103: 30
Total: 120
```
<details><summary>Hint 1</summary>Orders are at index 0, 1 and 2. Order 102 is `orders[1]`.</details>
<details><summary>Hint 2</summary>Make the changes before the printing loop, so the loop sees the new values.</details>

## When you finish
Paste your code and output here for review.
