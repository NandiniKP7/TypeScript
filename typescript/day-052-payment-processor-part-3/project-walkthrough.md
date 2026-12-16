# Day 52: Payment Processor (Part 3): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
The full payment processor. Each payment has a method, an amount (one number or a list), and a date that is either a `Date` object or text. Some payments fail in different ways: some throw an `Error`, one throws plain text. The program catches every failure, prints one line per payment and a summary. It prints:

```
#1 2025-03-01 cash: 25 + fee 0 = 25
#2 2025-03-02 card: 30 + fee 0.6 = 30.6
#3 failed (transfer limit is 500)
#4 failed (bad date: soon)
#5 failed (amount must be above zero)
Paid: 2, failed: 3, collected: 55.6
Date objects: 2, date texts: 3
```

## What you'll learn
- `instanceof Date` and `instanceof Error`
- Combining `typeof`, `===`, `Array.isArray` and `instanceof`
- Handling thrown values of different kinds

## Before you start
Create `day52.ts`. Run with `npx tsx day52.ts`.

Lines that end with `// TEMP` are test lines. Delete them in Step 7.

## Build it, step by step

### Step 1: Types and data
**Type this:**
```ts
type Method = "cash" | "card" | "transfer";
type Payment = {
  id: number;
  method: Method;
  amount: number | number[];
  paidAt: Date | string;
};

const payments: Payment[] = [
  { id: 1, method: "cash", amount: 25, paidAt: new Date("2025-03-01T10:00:00Z") },
  { id: 2, method: "card", amount: [10, 20], paidAt: "2025-03-02" },
  { id: 3, method: "transfer", amount: 900, paidAt: "2025-03-05" },
  { id: 4, method: "card", amount: 10, paidAt: "soon" },
  { id: 5, method: "card", amount: [], paidAt: new Date("2025-03-09T12:00:00Z") },
];
```
**You should see:** nothing yet.
**Why:** `paidAt` may be a `Date` object or text. Payments 3, 4 and 5 are made to fail on purpose, each for a different reason.

### Step 2: One kind of date
**Type this:**
```ts
function toDate(paidAt: Date | string): Date {
  const date = paidAt instanceof Date ? paidAt : new Date(paidAt);
  if (Number.isNaN(date.getTime())) {
    throw `bad date: ${paidAt}`;
  }
  return date;
}
console.log(toDate("2025-03-02").toISOString()); // TEMP
```
**You should see:** `2025-03-02T00:00:00.000Z`
**Why:** `instanceof Date` decides whether the value is already a `Date`. If not, it is text, and `new Date(text)` converts it. An invalid date has a `NaN` time, so the function throws a plain text. (Throwing text is unusual, but it lets you practise today's lesson.)

### Step 3: Describe any failure
**Type this:**
```ts
function describeFailure(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return "unknown failure";
}
```
**You should see:** nothing yet.
**Why:** A `catch` gets an `unknown` value. `instanceof Error` handles real errors. `typeof` handles thrown text.

### Step 4: The amount and the fee
**Type this:**
```ts
function totalOf(amount: number | number[]): number {
  if (Array.isArray(amount)) {
    let sum = 0;
    for (const part of amount) {
      sum += part;
    }
    return sum;
  }
  return amount;
}

function feeFor(method: Method, total: number): number {
  if (method === "cash") {
    return 0;
  }
  if (method === "card") {
    return (total * 2) / 100;
  }
  return 1;
}
console.log(totalOf([10, 20]), feeFor("card", 30)); // TEMP
```
**You should see:** `30 0.6`
**Why:** These two helpers use `Array.isArray` and `===` narrowing from yesterday.

### Step 5: Process one payment
**Type this:**
```ts
function processPayment(payment: Payment): number {
  const date = toDate(payment.paidAt);
  const total = totalOf(payment.amount);
  if (total <= 0) {
    throw new Error("amount must be above zero");
  }
  if (payment.method === "transfer" && total > 500) {
    throw new Error("transfer limit is 500");
  }
  const fee = feeFor(payment.method, total);
  const day = date.toISOString().slice(0, 10);
  console.log(`#${payment.id} ${day} ${payment.method}: ${total} + fee ${fee} = ${total + fee}`);
  return total + fee;
}
processPayment(payments[0]); // TEMP
```
**You should see:**
```
#1 2025-03-01 cash: 25 + fee 0 = 25
```
**Why:** The function throws on bad input and prints a line on success. `toISOString().slice(0, 10)` keeps only the `YYYY-MM-DD` part.

### Step 6: Process everything safely
Delete the lines that end with `// TEMP`. Then type this at the bottom:
```ts
let paid = 0;
let failed = 0;
let collected = 0;
for (const payment of payments) {
  try {
    collected += processPayment(payment);
    paid++;
  } catch (error) {
    console.log(`#${payment.id} failed (${describeFailure(error)})`);
    failed++;
  }
}
console.log(`Paid: ${paid}, failed: ${failed}, collected: ${collected}`);
```
**You should see:**
```
#1 2025-03-01 cash: 25 + fee 0 = 25
#2 2025-03-02 card: 30 + fee 0.6 = 30.6
#3 failed (transfer limit is 500)
#4 failed (bad date: soon)
#5 failed (amount must be above zero)
Paid: 2, failed: 3, collected: 55.6
```
**Why:** Each failure is caught, described and counted, and the loop goes on.

### Step 7: Count the date kinds
**Type this:**
```ts
let dateObjects = 0;
let dateTexts = 0;
for (const payment of payments) {
  if (payment.paidAt instanceof Date) {
    dateObjects++;
  } else {
    dateTexts++;
  }
}
console.log(`Date objects: ${dateObjects}, date texts: ${dateTexts}`);
```
**You should see:** `Date objects: 2, date texts: 3`

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `instanceof` separates `Date` from text, and `Error` from other thrown values.
- A real program mixes `typeof`, `===`, `Array.isArray`, `in` and `instanceof`, each for the right kind of value.

## If something breaks
- **`The left-hand side of an 'instanceof' expression must be of type 'any', an object type or a type parameter`:** you used `instanceof` on text or a number. Use `typeof`.
- **`'error' is of type 'unknown'`:** check `error instanceof Error` before reading `error.message`.
- **The date prints one day off:** `toISOString()` uses UTC time. Create the dates with a `Z` at the end, as in the data.
