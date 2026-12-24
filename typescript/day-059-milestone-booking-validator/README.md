# Day 59: Build It Piece by Piece 🧩 — Milestone 4: How to Build a Data-Validation Program

**Time:** 20 minutes reading, then build the project in `exercises.md`. Create `day59.ts` and run it with `npx tsx day59.ts`.

## What you are learning today, and why

**Concept:** no new TypeScript today. The skill is **how to build a whole program** that takes data you cannot trust and produces trusted results: write down what goes in and out, build in small layers, and test each layer before the next.

**Why it matters at work:** real tasks are never "write one function". They are "take this messy input and produce a report". If you build everything at once, you get 40 errors and no idea where to start. If you build one layer at a time, you always know which line broke.

---

## The story

A bakery receives orders from another system. Each order is a loose, untrusted value. Your program must check every order, print an accepted line with the price or a rejected line with the reasons, and then print a summary.

You will build it in layers. The project in `exercises.md` is the same process on a different problem (gym bookings).

---

## Step 0: write it down before you code

Four short answers. Put them in a comment at the top of your file.

```
1. Input:    a list of unknown values (each might be wrong)
2. Trusted:  an Order = id, customer, size, items, optional voucher
3. Results:  each value is "accepted" or "rejected"
4. Report:   one line per value, then a summary
```

If you cannot answer these four, you are not ready to code yet. Read the spec again.

---

## The layers

Each layer uses only the layers below it. Build one, print a test, then move on.

```
Layer 1  types           (what is an Order? what is a result?)
Layer 2  small guards    (is this text? is this a positive whole number?)
Layer 3  the checker     (list the problems with one value)
Layer 4  the result      (accepted or rejected)
Layer 5  business rules  (price, totals)
Layer 6  the report      (print the lines and the summary)
```

---

## Layer 1: the types

Write down what a good order looks like, and the two kinds of result. One field per line.

```ts
type Size = "small" | "medium" | "large";

type Order = {
  id: number;
  customer: string;
  size: Size;
  items: number[];
  voucher?: string;
};

type Accepted = {
  status: "accepted";
  position: number;
  order: Order;
};

type Rejected = {
  status: "rejected";
  position: number;
  reasons: string[];
};

type Checked = Accepted | Rejected;

const example: Checked = {
  status: "rejected",
  position: 3,
  reasons: ["not an object"],
};
console.log(example);
// { status: 'rejected', position: 3, reasons: [ 'not an object' ] }
```

The `?` after `voucher` means the voucher is optional: it may be missing.

---

## Layer 2: small guards, each tested alone

One guard for each kind of value. Test each one with a good and a bad input **right away**.

```ts
type Size = "small" | "medium" | "large";

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

function isNonEmptyText(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isSize(value: unknown): value is Size {
  return value === "small" || value === "medium" || value === "large";
}

function isNumberList(value: unknown): value is number[] {
  return Array.isArray(value) && value.every(isPositiveInteger);
}

console.log(isPositiveInteger(3));      // true
console.log(isPositiveInteger("3"));    // false
console.log(isNonEmptyText("  "));      // false
console.log(isSize("huge"));            // false
console.log(isNumberList([1, 2]));      // true
console.log(isNumberList([1, 0]));      // false
console.log(isNumberList([]));          // true
```

`list.every(isPositiveInteger)` means: "is this true for **every** item?". An empty list passes, because nothing fails.

---

## Layer 3: the checker returns a list of reasons

The checker looks at one value and returns the list of everything that is wrong. **An empty list means valid.** It does not stop at the first problem: it collects all of them.

```ts
type Size = "small" | "medium" | "large";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

function isNonEmptyText(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isSize(value: unknown): value is Size {
  return value === "small" || value === "medium" || value === "large";
}

function isNumberList(value: unknown): value is number[] {
  return Array.isArray(value) && value.every(isPositiveInteger);
}

function checkOrder(value: unknown): string[] {
  if (!isObject(value)) {
    return ["not an object"];
  }
  const problems: string[] = [];
  if (!isPositiveInteger(value.id)) {
    problems.push("id must be a positive whole number");
  }
  if (!isNonEmptyText(value.customer)) {
    problems.push("customer must be non-empty text");
  }
  if (!isSize(value.size)) {
    problems.push("size must be small, medium or large");
  }
  if (!isNumberList(value.items)) {
    problems.push("items must be a list of positive whole numbers");
  }
  if ("voucher" in value && typeof value.voucher !== "string") {
    problems.push("voucher must be text");
  }
  return problems;
}

console.log(checkOrder({ id: 1, customer: "Mia", size: "small", items: [11] }));
// []
console.log(checkOrder({ id: 5, customer: "Zed", size: "huge", items: [1], voucher: 7 }));
// [ 'size must be small, medium or large', 'voucher must be text' ]
console.log(checkOrder("order 3"));
// [ 'not an object' ]
```

Notice the pattern: first "is it an object?", then **one `if` per rule**, each pushing a reason. An optional property is checked only when it is present (`"voucher" in value`).

Get this layer right for **all your test values** before you write any price code. If the reasons are wrong here, everything below is wrong too.

---

## Layer 4: the result, accepted or rejected

A result function turns one value and its position into a `Checked`. It calls the checker. If the list is empty, the value is accepted. To give the compiler proof that the value is an `Order`, write a guard that uses the checker:

```ts
type Size = "small" | "medium" | "large";

type Order = {
  id: number;
  customer: string;
  size: Size;
  items: number[];
  voucher?: string;
};

type Accepted = {
  status: "accepted";
  position: number;
  order: Order;
};

type Rejected = {
  status: "rejected";
  position: number;
  reasons: string[];
};

type Checked = Accepted | Rejected;

// pretend checker, to keep this example short (the real one is Layer 3)
function checkOrder(value: unknown): string[] {
  return typeof value === "object" ? [] : ["not an object"];
}

function isOrder(value: unknown): value is Order {
  return checkOrder(value).length === 0;
}

function toResult(value: unknown, position: number): Checked {
  if (isOrder(value)) {
    return { status: "accepted", position: position, order: value };
  }
  return { status: "rejected", position: position, reasons: checkOrder(value) };
}

console.log(toResult("order 3", 3));
// { status: 'rejected', position: 3, reasons: [ 'not an object' ] }
```

---

## Layer 5: business rules, on trusted data only

Price rules are only safe **after** a value is known to be an `Order`. Rules for this bakery:

- Price by size: small 10, medium 15, large 25.
- Each size includes some items: small 1, medium 3, large 5.
- Every item above that costs 2 extra (a **default parameter** `extraPrice = 2`).
- A voucher exactly equal to `"SAVE3"` takes 3 off. Any other voucher does nothing.
- The number of extra items is never below 0.

Two functions look up a value for each size. Each handles **every** size and ends in `assertNever`, so adding a size later shows an error here.

```ts
type Size = "small" | "medium" | "large";

type Order = {
  id: number;
  customer: string;
  size: Size;
  items: number[];
  voucher?: string;
};

function assertNever(value: never): never {
  throw new Error(`Unhandled: ${JSON.stringify(value)}`);
}

function sizePrice(size: Size): number {
  if (size === "small") {
    return 10;
  } else if (size === "medium") {
    return 15;
  } else if (size === "large") {
    return 25;
  } else {
    return assertNever(size);
  }
}

function includedItems(size: Size): number {
  if (size === "small") {
    return 1;
  } else if (size === "medium") {
    return 3;
  } else if (size === "large") {
    return 5;
  } else {
    return assertNever(size);
  }
}

function extraItems(order: Order): number {
  return Math.max(0, order.items.length - includedItems(order.size));
}

function total(order: Order, extraPrice: number = 2): number {
  let sum = sizePrice(order.size) + extraItems(order) * extraPrice;
  if (order.voucher === "SAVE3") {
    sum = sum - 3;
  }
  return sum;
}

console.log(total({ id: 1, customer: "Mia", size: "small", items: [11, 12, 13] }));
// 14   (2 extra items: 10 + 4)
console.log(total({ id: 2, customer: "Leo", size: "large", items: [11], voucher: "SAVE3" }));
// 22   (25 - 3)
console.log(total({ id: 4, customer: "Ola", size: "large", items: [] }));
// 25   (extra is 0, never negative)
```

A **rest parameter** collects any number of arguments into one list. Use it to add up the totals:

```ts
function sum(...numbers: number[]): number {
  let result = 0;
  for (const n of numbers) {
    result = result + n;
  }
  return result;
}

console.log(sum(14, 22, 19));   // 55
console.log(sum());             // 0
```

To pass a whole list to it, spread the list: `sum(...totals)`.

---

## Layer 6: the report

One line per result. The line printer handles both result variants and ends in `assertNever`. Then a loop prints every line, and a summary closes the report.

The finished bakery program, all layers together:

```ts
type Size = "small" | "medium" | "large";

type Order = {
  id: number;
  customer: string;
  size: Size;
  items: number[];
  voucher?: string;
};

type Accepted = {
  status: "accepted";
  position: number;
  order: Order;
};

type Rejected = {
  status: "rejected";
  position: number;
  reasons: string[];
};

type Checked = Accepted | Rejected;

function assertNever(value: never): never {
  throw new Error(`Unhandled: ${JSON.stringify(value)}`);
}

// ---- Layer 2: guards ----
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

function isNonEmptyText(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isSize(value: unknown): value is Size {
  return value === "small" || value === "medium" || value === "large";
}

function isNumberList(value: unknown): value is number[] {
  return Array.isArray(value) && value.every(isPositiveInteger);
}

// ---- Layer 3: the checker ----
function checkOrder(value: unknown): string[] {
  if (!isObject(value)) {
    return ["not an object"];
  }
  const problems: string[] = [];
  if (!isPositiveInteger(value.id)) {
    problems.push("id must be a positive whole number");
  }
  if (!isNonEmptyText(value.customer)) {
    problems.push("customer must be non-empty text");
  }
  if (!isSize(value.size)) {
    problems.push("size must be small, medium or large");
  }
  if (!isNumberList(value.items)) {
    problems.push("items must be a list of positive whole numbers");
  }
  if ("voucher" in value && typeof value.voucher !== "string") {
    problems.push("voucher must be text");
  }
  return problems;
}

// ---- Layer 4: the result ----
function isOrder(value: unknown): value is Order {
  return checkOrder(value).length === 0;
}

function toResult(value: unknown, position: number): Checked {
  if (isOrder(value)) {
    return { status: "accepted", position: position, order: value };
  }
  return { status: "rejected", position: position, reasons: checkOrder(value) };
}

// ---- Layer 5: business rules ----
function sizePrice(size: Size): number {
  if (size === "small") {
    return 10;
  } else if (size === "medium") {
    return 15;
  } else if (size === "large") {
    return 25;
  } else {
    return assertNever(size);
  }
}

function includedItems(size: Size): number {
  if (size === "small") {
    return 1;
  } else if (size === "medium") {
    return 3;
  } else if (size === "large") {
    return 5;
  } else {
    return assertNever(size);
  }
}

function extraItems(order: Order): number {
  return Math.max(0, order.items.length - includedItems(order.size));
}

function total(order: Order, extraPrice: number = 2): number {
  let sum = sizePrice(order.size) + extraItems(order) * extraPrice;
  if (order.voucher === "SAVE3") {
    sum = sum - 3;
  }
  return sum;
}

function sum(...numbers: number[]): number {
  let result = 0;
  for (const n of numbers) {
    result = result + n;
  }
  return result;
}

// ---- Layer 6: the report ----
function line(result: Checked): string {
  if (result.status === "accepted") {
    const o = result.order;
    return `#${result.position} ${o.customer} (${o.size}): ${o.items.length} items, ${extraItems(o)} extra, total ${total(o)}`;
  } else if (result.status === "rejected") {
    return `#${result.position} rejected: ${result.reasons.join("; ")}`;
  } else {
    return assertNever(result);
  }
}

const incoming: unknown[] = [
  { id: 1, customer: "Mia", size: "small", items: [11, 12, 13] },
  { id: 2, customer: "Leo", size: "large", items: [11], voucher: "SAVE3" },
  "order 3",
  { id: 4, customer: "", size: "medium", items: [] },
  { id: 5, customer: "Zed", size: "huge", items: [1], voucher: 7 },
  { id: 6, customer: "Ola", size: "medium", items: [1, 2, 3, 4, 5] },
];

const results: Checked[] = [];
for (let i = 0; i < incoming.length; i++) {
  results.push(toResult(incoming[i], i + 1));
}

for (const result of results) {
  console.log(line(result));
}

const accepted: Accepted[] = results.filter((r): r is Accepted => r.status === "accepted");
const totals: number[] = accepted.map((a) => total(a.order));

let best = accepted[0];
for (const a of accepted) {
  if (total(a.order) > total(best.order)) {
    best = a;
  }
}

const rejectedPositions: number[] = results
  .filter((r): r is Rejected => r.status === "rejected")
  .map((r) => r.position);

console.log("---");
console.log(`Accepted: ${accepted.length} of ${results.length}`);
console.log(`Revenue: ${sum(...totals)}`);
console.log(`Best order: #${best.position} ${best.order.customer} (${total(best.order)})`);
console.log(`Rejected: ${rejectedPositions.join(", ")}`);
// #1 Mia (small): 3 items, 2 extra, total 14
// #2 Leo (large): 1 items, 0 extra, total 22
// #3 rejected: not an object
// #4 rejected: customer must be non-empty text
// #5 rejected: size must be small, medium or large; voucher must be text
// #6 Ola (medium): 5 items, 2 extra, total 19
// ---
// Accepted: 3 of 6
// Revenue: 55
// Best order: #2 Leo (22)
// Rejected: 3, 4, 5
```

Two details to notice:
- **Best order:** `best` starts as the first accepted order. The `>` means that in a tie the **first** one stays the best.
- **Rejected positions:** `filter` keeps the rejected results, `map` takes just the positions.

---

## When something goes wrong, print

- A good value is **rejected**: print `checkOrder(value)` for it. The reasons tell you which guard is too strict.
- A bad value is **accepted**: one of your guards is too loose. Test each guard alone with good and bad inputs.
- The compiler says `... is not assignable to parameter of type 'never'`: a variant has no branch in a function that ends in `assertNever`.
- A total is off: print the pieces before adding them.

```ts
const sizeCost = 10;
const extra = 2;
const discount = 3;
console.log("size:", sizeCost, "extra:", extra, "discount:", discount);
// size: 10 extra: 2 discount: 3
```

---

## Your turn 🎯

Open `exercises.md`. It gives you the spec for a gym booking validator, with real input and output for every piece. Do the "Plan before you code" step first, then build one layer at a time, starting with the guards. Do not look at the hints until you have been stuck for 10 minutes.

**Remember:** write down input, trusted type, results and report. Build one layer, test it, then build the next.
