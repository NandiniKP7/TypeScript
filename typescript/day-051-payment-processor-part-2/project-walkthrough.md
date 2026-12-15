# Day 51: Payment Processor (Part 2): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
Payment requests arrive with a method (`cash`, `card` or `transfer`), an amount that is one value or a list of parts, and an optional note. The program works out the total, the fee for the method, and prints one line per request. It prints:

```
#1 cash: 25 + fee 0 = 25 (paid at desk)
#2 card: 30 + fee 0.6 = 30.6 [3 parts, 1 invalid]
#3 transfer: 100 + fee 1 = 101
#4 card: no valid amount
#5 card: no valid amount [0 parts, 0 invalid]
Collected: 156.6
```

## What you'll learn
- Narrowing exact words with `===`
- `Array.isArray()` for "one or a list"
- Checking every element of a list

## Before you start
Create `day51.ts`. Run with `npx tsx day51.ts`.

Lines that end with `// TEMP` are test lines. Delete them in Step 6.

## Build it, step by step

### Step 1: The types and the data
**Type this:**
```ts
type Method = "cash" | "card" | "transfer";
type Amount = string | number;
type Payment = {
  id: number;
  method: Method;
  amount: Amount | Amount[];
  note?: string | null;
};

const requests: Payment[] = [
  { id: 1, method: "cash", amount: 25, note: "paid at desk" },
  { id: 2, method: "card", amount: ["10", "20", "x"] },
  { id: 3, method: "transfer", amount: "$100", note: null },
  { id: 4, method: "card", amount: -4 },
  { id: 5, method: "card", amount: [] },
];
```
**You should see:** nothing yet.
**Why:** `Method` lists exact words. `Amount | Amount[]` means "one amount or a list of amounts". `note?` may be missing, and it may also be `null`.

### Step 2: Clean one amount (from Day 50)
**Type this:**
```ts
function toAmount(raw: Amount): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) && raw > 0 ? raw : null;
  }
  const n = Number(raw.trim().replace("$", ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}
console.log(toAmount("$100")); // TEMP
console.log(toAmount("x")); // TEMP
```
**You should see:**
```
100
null
```
**Why:** This is the same idea as yesterday: `typeof` narrows, and `null` means "not a usable amount".

### Step 3: One amount or a list
**Type this:**
```ts
function sumAmounts(input: Amount | Amount[]): { total: number; parts: number; invalid: number } {
  if (Array.isArray(input)) {
    let total = 0;
    let invalid = 0;
    for (const part of input) {
      const amount = toAmount(part);
      if (amount === null) {
        invalid++;
      } else {
        total += amount;
      }
    }
    return { total, parts: input.length, invalid };
  }
  const single = toAmount(input);
  return { total: single ?? 0, parts: 1, invalid: single === null ? 1 : 0 };
}
console.log(sumAmounts(["10", "20", "x"])); // TEMP
console.log(sumAmounts(25)); // TEMP
```
**You should see:**
```
{ total: 30, parts: 3, invalid: 1 }
{ total: 25, parts: 1, invalid: 0 }
```
**Why:** In the `if`, `input` is a list of amounts. After it returns, `input` is a single `Amount`. `single ?? 0` gives `0` when the amount was not usable (day 43). The function returns an object with three numbers (day 35).

### Step 4: The fee, with equality narrowing
**Type this:**
```ts
function feeFor(method: Method, total: number): number {
  if (method === "cash") {
    return 0;
  }
  if (method === "card") {
    return (total * 2) / 100;
  }
  return 1;
}
console.log(feeFor("card", 30)); // TEMP
```
**You should see:** `0.6`
**Why:** After the two `===` checks, only `"transfer"` is left, so the last line is the transfer fee: 1.

### Step 5: One line per payment
**Type this:**
```ts
function handlePayment(payment: Payment): number {
  const sum = sumAmounts(payment.amount);
  let paid = 0;
  let line = `#${payment.id} ${payment.method}: `;
  if (sum.total === 0) {
    line += "no valid amount";
  } else {
    const fee = feeFor(payment.method, sum.total);
    paid = sum.total + fee;
    line += `${sum.total} + fee ${fee} = ${paid}`;
  }
  if (Array.isArray(payment.amount)) {
    line += ` [${sum.parts} parts, ${sum.invalid} invalid]`;
  }
  if (payment.note) {
    line += ` (${payment.note})`;
  }
  console.log(line);
  return paid;
}
handlePayment(requests[0]); // TEMP
```
**You should see:**
```
#1 cash: 25 + fee 0 = 25 (paid at desk)
```
**Why:** `Array.isArray(payment.amount)` is only for the extra text. `if (payment.note)` is a truthy check: it removes `undefined`, `null` and `""` in one step. `paid` is returned so the caller can add it up.

### Step 6: Process all and total them
Delete every line that ends with `// TEMP`. Then type this at the bottom:
```ts
let collected = 0;
for (const payment of requests) {
  collected += handlePayment(payment);
}
console.log(`Collected: ${collected}`);
```
**You should see:**
```
#1 cash: 25 + fee 0 = 25 (paid at desk)
#2 card: 30 + fee 0.6 = 30.6 [3 parts, 1 invalid]
#3 transfer: 100 + fee 1 = 101
#4 card: no valid amount
#5 card: no valid amount [0 parts, 0 invalid]
Collected: 156.6
```

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `===` removes exact words from a union.
- `Array.isArray` separates one item from a list. Each element of the list is checked by `toAmount`.
- Truthy checks on `note` handle `undefined`, `null` and `""` together.

## If something breaks
- **`Type '"cahs"' is not assignable to type 'Method'`:** a method word in the data is misspelled. Use `"cash"`, `"card"` or `"transfer"`.
- **`Duplicate identifier 'PaymentRequest'`:** some names such as `PaymentRequest` already exist in the browser type library. Use a different name such as `Payment`.
- **`This comparison appears to be unintentional`:** a word in an `===` check is not one of the three methods.
