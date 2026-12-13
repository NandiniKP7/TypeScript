# Day 49: Order Identifier Normalizer: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
Order ids arrive as numbers or as text in different forms. The program turns each into one standard form like `ORD-1042`, counts how many arrived as numbers and as text, and describes two contact methods using an object union. It prints:

```
ORD-1042
ORD-77
ORD-88
ORD-5
ORD-12
Numbers: 2, text: 3
email: ana@x.com
sms: 555-0101
```

## What you'll learn
- A parameter of type `string | number`
- Narrowing a union with `typeof`
- A union of two object types

## Before you start
Create `day49.ts`. Run with `npx tsx day49.ts`.

Lines that end with `// TEMP` are test lines. Delete them in Step 3.

## Build it, step by step

### Step 1: A union variable
**Type this:**
```ts
let rawId: string | number = 1042;
console.log(rawId); // TEMP
rawId = "ord-77";
console.log(rawId); // TEMP
```
**You should see:**
```
ord-77
ord-77
```
**Why:** `rawId` may hold a number or text. Try `rawId = true` to see the compiler refuse it, then delete that line.

### Step 2: The normalizer
**Type this:**
```ts
function normalizeId(id: string | number): string {
  if (typeof id === "number") {
    return `ORD-${id}`;
  }
  const cleaned = id.trim().toUpperCase();
  if (cleaned.startsWith("ORD-")) {
    return cleaned;
  }
  return `ORD-${cleaned}`;
}
console.log(normalizeId(1042)); // TEMP
console.log(normalizeId(" 88 ")); // TEMP
```
**You should see:**
```
ORD-1042
ORD-88
```
**Why:** In the first `if`, `id` is a `number`. After it returns, `id` can only be a `string`, so `trim()` and `toUpperCase()` are allowed. `startsWith` was taught on day 11.

### Step 3: Normalize a whole list
Delete the lines that end with `// TEMP`. Then type this at the bottom:
```ts
const rawIds: (string | number)[] = [1042, "ord-77", " 88 ", "ORD-5", 12];
for (const id of rawIds) {
  console.log(normalizeId(id));
}
```
**You should see:**
```
ORD-1042
ORD-77
ORD-88
ORD-5
ORD-12
```
**Why:** The parentheses make the list hold items that are text or numbers.

### Step 4: Count the two kinds
**Type this:**
```ts
let numberCount = 0;
let textCount = 0;
for (const id of rawIds) {
  if (typeof id === "number") {
    numberCount++;
  } else {
    textCount++;
  }
}
console.log(`Numbers: ${numberCount}, text: ${textCount}`);
```
**You should see:** `Numbers: 2, text: 3`

### Step 5: An object union
**Type this:**
```ts
type EmailContact = { channel: string; address: string };
type PhoneContact = { channel: string; phone: string };

function describeContact(c: EmailContact | PhoneContact): string {
  if ("address" in c) {
    return `${c.channel}: ${c.address}`;
  }
  return `${c.channel}: ${c.phone}`;
}
```
**You should see:** nothing yet.
**Why:** Both types have `channel`, but only one has `address`. The `in` check decides which one you have.

### Step 6: Use it
**Type this:**
```ts
console.log(describeContact({ channel: "email", address: "ana@x.com" }));
console.log(describeContact({ channel: "sms", phone: "555-0101" }));
```
**You should see:**
```
email: ana@x.com
sms: 555-0101
```

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- A union parameter must be narrowed before you use type-specific methods.
- After an early `return`, the compiler removes that type from the union.
- An object union is narrowed with `in`.

## If something breaks
- **`Property 'trim' does not exist on type 'string | number'`:** you are using `trim` before the `typeof` check.
- **`Property 'phone' does not exist on type 'EmailContact | PhoneContact'`:** check with `in` first.
- **`(string | number)[]` and `string | number[]` behave differently:** use the parentheses for a list of mixed items.
