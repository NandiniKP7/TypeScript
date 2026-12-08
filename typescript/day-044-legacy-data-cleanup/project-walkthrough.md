# Day 44: Legacy Data Cleanup: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
You are given an old program full of `any`. You rewrite it with precise types and the output stays the same. It prints:

```
Ana owes 0
Ben owes 25.5
Cara owes 0
Paid total: 100
```

The old program is:

```text
const orders: any[] = [
  { id: 1, customer: "Ana", total: 40, paid: true },
  { id: 2, customer: "Ben", total: 25.5, paid: false },
  { id: 3, customer: "Cara", total: 60, paid: true },
];

function paidTotal(list: any): any {
  let sum: any = 0;
  for (const o of list) {
    if (o.paid) {
      sum += o.total;
    }
  }
  return sum;
}

function label(o: any): any {
  return o.customer + " owes " + (o.paid ? 0 : o.total);
}

for (const o of orders) {
  console.log(label(o));
}
console.log("Paid total:", paidTotal(orders));
```

## What you'll learn
- Finding every `any`
- Choosing the real type for each one
- Letting the compiler check your work

## Before you start
Create `day44.ts`. Run with `npx tsx day44.ts`. You will write the **clean** version in this file. (To try the old one, put it in another file and run it first.)

## Build it, step by step

### Step 1: Name the shape of one order
**Type this:**
```ts
type Order = {
  id: number;
  customer: string;
  total: number;
  paid: boolean;
};
```
**You should see:** nothing yet.
**Why:** In the old data, each order has these four properties. Writing them down replaces `any` for the items.

### Step 2: Type the list
**Type this:**
```ts
const orders: Order[] = [
  { id: 1, customer: "Ana", total: 40, paid: true },
  { id: 2, customer: "Ben", total: 25.5, paid: false },
  { id: 3, customer: "Cara", total: 60, paid: true },
];
```
**You should see:** nothing yet.
**Why:** `any[]` became `Order[]`. If you now misspell a property in an order, the compiler tells you.

### Step 3: Clean the total function
**Type this:**
```ts
function paidTotal(list: Order[]): number {
  let sum = 0;
  for (const o of list) {
    if (o.paid) {
      sum += o.total;
    }
  }
  return sum;
}
```
**You should see:** nothing yet.
**Why:** Three `any` are gone. The parameter is a list of orders, the result is a number, and `let sum = 0` is inferred as `number` with no type written (day 41).

### Step 4: Clean the label function
**Type this:**
```ts
function label(o: Order): string {
  return o.customer + " owes " + (o.paid ? 0 : o.total);
}
```
**You should see:** nothing yet.
**Why:** The function returns text, so the return type is `string`. The `?:` part gives `0` for a paid order and the total for an unpaid one.

### Step 5: Print the labels
**Type this:**
```ts
for (const o of orders) {
  console.log(label(o));
}
```
**You should see:**
```
Ana owes 0
Ben owes 25.5
Cara owes 0
```

### Step 6: Print the total
**Type this:**
```ts
console.log("Paid total:", paidTotal(orders));
```
**You should see:** `Paid total: 100`

### Step 7: See the new protection
Temporarily add this line at the end, read the error, and delete it:
```text
console.log(orders[0].totl);
```
**You should see (in `npx tsc --noEmit --strict day44.ts`):** `Property 'totl' does not exist on type 'Order'. Did you mean 'total'?`
**Why:** In the old version, this typo would print `undefined` and nobody would notice. Now it is caught before the program runs.

## Check yourself
Run the file. The output must be identical to the old program.

## Recap
- Replace `any[]` with a list of a named type, `any` parameters with real types and `any` on locals with inference.
- The output stays the same, but mistakes are now found by the compiler.

## If something breaks
- **A new error appears after you add types:** read it. It may be a real bug that `any` was hiding.
- **`Parameter 'x' implicitly has an 'any' type`:** a parameter has no type. Write one.
- **The output changed:** only types should change in a cleanup. Compare the logic with the old code.
