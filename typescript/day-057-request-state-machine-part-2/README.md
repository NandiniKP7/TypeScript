# Day 57: The Parcel That Can't Be Lost 📦 — Discriminated Unions (Part 2): Safe State Variants

**Time:** 20 minutes. Create `day57.ts` and code along. Run it with `npx tsx day57.ts`. To see compile errors, run `npx tsc --noEmit --strict day57.ts`.

## What you are learning today, and why

**Concept:** a request, parcel or order is always in **one** state, and each state carries only its own data. You describe that with a union of small types, then write functions that move from one state to the next (transitions).

**Why it matters at work:** with one loose type, your program can hold impossible things, like "loading, with data, and failed" at once. With one type per state, those combinations cannot be written, and every function knows which fields it can trust.

---

## The story

You work at a parcel company. A parcel is always in exactly one of these states:

- `packed`: has a list of items
- `shipped`: has a carrier name
- `delivered`: has the name of who signed for it
- `returned`: has a reason

---

## The problem: one loose type

The first idea is one type with optional fields:

```ts
type Loose = {
  status: string;
  items?: string[];
  carrier?: string;
  signedBy?: string;
  reason?: string;
};

const impossible: Loose = {
  status: "delivered",
  items: ["book"],
  reason: "wrong address",
};

console.log(impossible);
// { status: 'delivered', items: [ 'book' ], reason: 'wrong address' }
```

The parcel says it is delivered, has items, and has a return reason. TypeScript accepts it. Every function that reads it has to guess which fields to trust.

---

## The fix: one type for each state

Give each state its own type, with only the fields that belong to it. One field per line makes it easy to read:

```ts
type PackedParcel = {
  status: "packed";
  items: string[];
};

type ShippedParcel = {
  status: "shipped";
  carrier: string;
};

type DeliveredParcel = {
  status: "delivered";
  signedBy: string;
};

type ReturnedParcel = {
  status: "returned";
  reason: string;
};

type Parcel = PackedParcel | ShippedParcel | DeliveredParcel | ReturnedParcel;
```

Now `{ status: "delivered", reason: "x" }` is a compile error. The impossible parcel cannot be written.

The word in `status` is the **label** of the variant. Checking it tells TypeScript which variant you are holding.

---

## A function that needs one specific variant

When a function only makes sense for one state, ask for that variant as the parameter type. The caller has to check the status first.

```ts
type PackedParcel = {
  status: "packed";
  items: string[];
};

type ShippedParcel = {
  status: "shipped";
  carrier: string;
};

type Parcel = PackedParcel | ShippedParcel;

function itemText(parcel: PackedParcel): string {
  return parcel.items.join(", ");
}

function describe(parcel: Parcel): string {
  if (parcel.status === "packed") {
    return itemText(parcel);
  }
  return "no items";
}

console.log(describe({ status: "packed", items: ["book", "pen"] }));   // book, pen
console.log(describe({ status: "shipped", carrier: "Speedy" }));      // no items
```

Without the `if`, `itemText(parcel)` is an error, because `parcel` could also be a `ShippedParcel`.

---

## Turn a state into text: `label`

`label` takes any parcel and returns one short text. Check the status, then use that state's own fields.

- `list.length` is how many items are in a list.
- `list.join(", ")` glues the items into one text.

**Input:** a `Parcel`. **Output:** a `string`.

| Input | Output |
|---|---|
| `{ status: "packed", items: ["book", "pen"] }` | `packed (2 items)` |
| `{ status: "returned", reason: "wrong address" }` | `returned (wrong address)` |
| `{ status: "shipped", carrier: "Speedy" }` | `shipped` |

```ts
type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string }
  | { status: "delivered"; signedBy: string }
  | { status: "returned"; reason: string };

function label(parcel: Parcel): string {
  if (parcel.status === "packed") {
    return `packed (${parcel.items.length} items)`;
  } else if (parcel.status === "returned") {
    return `returned (${parcel.reason})`;
  } else {
    return parcel.status;   // shipped or delivered: just the word
  }
}

console.log(label({ status: "packed", items: ["book", "pen"] }));       // packed (2 items)
console.log(label({ status: "returned", reason: "wrong address" }));    // returned (wrong address)
console.log(label({ status: "shipped", carrier: "Speedy" }));          // shipped
```

---

## Moves: from one state to the next

A **move** (a *transition*) is a function that takes the current parcel and returns the next parcel. Its return type is the **whole** `Parcel`, because the next state can be any variant.

Each move has one rule: which statuses it accepts. For every other status, it returns **the same object it received**, which means "nothing changed".

```ts
type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string }
  | { status: "delivered"; signedBy: string }
  | { status: "returned"; reason: string };

function ship(parcel: Parcel): Parcel {
  if (parcel.status === "packed" || parcel.status === "returned") {
    return { status: "shipped", carrier: "Speedy" };
  }
  return parcel;   // not allowed from this state: same object back
}

function deliver(parcel: Parcel, signedBy: string): Parcel {
  if (parcel.status === "shipped") {
    return { status: "delivered", signedBy: signedBy };
  }
  return parcel;
}

function sendBack(parcel: Parcel, reason: string): Parcel {
  if (parcel.status === "shipped") {
    return { status: "returned", reason: reason };
  }
  return parcel;
}

const packed: Parcel = { status: "packed", items: ["book"] };
console.log(ship(packed));                       // { status: 'shipped', carrier: 'Speedy' }
console.log(deliver(packed, "Ana") === packed);  // true  (not allowed: same object back)
console.log(sendBack(ship(packed), "damaged"));  // { status: 'returned', reason: 'damaged' }
```

`===` between two objects asks: *are these the exact same object?* So `deliver(packed, "Ana") === packed` is `true` only because the move returned what it received.

`ship` accepts two statuses (`packed` or `returned`) with `||`. `deliver` and `sendBack` accept one, and take an extra value (`signedBy`, `reason`) to put in the new state.

---

## Print one line per move: the `step` helper

Without a helper, every move needs the same three lines of printing:

```ts
type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string }
  | { status: "delivered"; signedBy: string }
  | { status: "returned"; reason: string };

function label(parcel: Parcel): string {
  if (parcel.status === "packed") {
    return `packed (${parcel.items.length} items)`;
  } else if (parcel.status === "returned") {
    return `returned (${parcel.reason})`;
  } else {
    return parcel.status;
  }
}

function ship(parcel: Parcel): Parcel {
  if (parcel.status === "packed" || parcel.status === "returned") {
    return { status: "shipped", carrier: "Speedy" };
  }
  return parcel;
}

const before: Parcel = { status: "packed", items: ["book", "pen"] };
const after = ship(before);
console.log("ship: " + label(before) + " -> " + label(after));
// ship: packed (2 items) -> shipped
```

Repeat that for 8 moves and you copy the same line 8 times. So write the printing **once**, in a helper called `step`.

`step` does **not** decide anything. The move function decides. `step` only does two jobs:

1. It **prints** one line: `<name>: <before> -> <after>`, and adds ` (ignored)` when `after` is the very same object as `before`.
2. It **returns** `after`, so you can save the result.

```ts
type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string }
  | { status: "delivered"; signedBy: string }
  | { status: "returned"; reason: string };

function label(parcel: Parcel): string {
  if (parcel.status === "packed") {
    return `packed (${parcel.items.length} items)`;
  } else if (parcel.status === "returned") {
    return `returned (${parcel.reason})`;
  } else {
    return parcel.status;
  }
}

function ship(parcel: Parcel): Parcel {
  if (parcel.status === "packed" || parcel.status === "returned") {
    return { status: "shipped", carrier: "Speedy" };
  }
  return parcel;
}

function step(name: string, before: Parcel, after: Parcel): Parcel {
  const ignored = after === before ? " (ignored)" : "";
  console.log(`${name}: ${label(before)} -> ${label(after)}${ignored}`);
  return after;
}

let parcel: Parcel = { status: "packed", items: ["book", "pen"] };
parcel = step("ship", parcel, ship(parcel));
// ship: packed (2 items) -> shipped
parcel = step("ship", parcel, ship(parcel));
// ship: shipped -> shipped (ignored)
```

Read `parcel = step("ship", parcel, ship(parcel));` from the inside out:
1. `ship(parcel)` works out the next state.
2. `step(...)` prints the line and hands that next state back.
3. `parcel = ...` saves it, so the next move starts from the new state.

---

## Run a whole sequence

Because each `step` saves the result back, you can run a story one move at a time:

```ts
type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string }
  | { status: "delivered"; signedBy: string }
  | { status: "returned"; reason: string };

function label(parcel: Parcel): string {
  if (parcel.status === "packed") {
    return `packed (${parcel.items.length} items)`;
  } else if (parcel.status === "returned") {
    return `returned (${parcel.reason})`;
  } else {
    return parcel.status;
  }
}

function ship(parcel: Parcel): Parcel {
  if (parcel.status === "packed" || parcel.status === "returned") {
    return { status: "shipped", carrier: "Speedy" };
  }
  return parcel;
}

function deliver(parcel: Parcel, signedBy: string): Parcel {
  if (parcel.status === "shipped") {
    return { status: "delivered", signedBy: signedBy };
  }
  return parcel;
}

function step(name: string, before: Parcel, after: Parcel): Parcel {
  const ignored = after === before ? " (ignored)" : "";
  console.log(`${name}: ${label(before)} -> ${label(after)}${ignored}`);
  return after;
}

let parcel: Parcel = { status: "packed", items: ["book", "pen"] };
parcel = step("deliver", parcel, deliver(parcel, "Ana"));
parcel = step("ship", parcel, ship(parcel));
parcel = step("deliver", parcel, deliver(parcel, "Ana"));
console.log("---");
console.log(`Final: ${label(parcel)}`);
// deliver: packed (2 items) -> packed (2 items) (ignored)
// ship: packed (2 items) -> shipped
// deliver: shipped -> delivered
// ---
// Final: delivered
```

The first `deliver` is ignored: a parcel cannot be delivered before it is shipped.

---

## Pick out one variant from a list

You can write a small guard right inside `filter`. Read `(p): p is ReturnedParcel => ...` as: "keep `p` if this is true, and treat the kept ones as `ReturnedParcel`".

```ts
type ReturnedParcel = {
  status: "returned";
  reason: string;
};

type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string }
  | ReturnedParcel;

const list: Parcel[] = [
  { status: "shipped", carrier: "Speedy" },
  { status: "returned", reason: "wrong address" },
  { status: "packed", items: ["pen"] },
  { status: "returned", reason: "damaged" },
];

const returned = list.filter((p): p is ReturnedParcel => p.status === "returned");
console.log(returned.length);   // 2

const reasons = returned.map((p) => p.reason);
console.log(reasons.join(", "));   // wrong address, damaged
```

`returned` is a `ReturnedParcel[]`, so `p.reason` is safe.

---

## Count how many of each status

One counter for each status, and one `if / else if` chain inside a loop:

```ts
type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string }
  | { status: "delivered"; signedBy: string }
  | { status: "returned"; reason: string };

const list: Parcel[] = [
  { status: "shipped", carrier: "Speedy" },
  { status: "returned", reason: "wrong address" },
  { status: "packed", items: ["pen"] },
  { status: "returned", reason: "damaged" },
];

let packed = 0;
let shipped = 0;
let delivered = 0;
let returned = 0;
for (const parcel of list) {
  if (parcel.status === "packed") {
    packed++;
  } else if (parcel.status === "shipped") {
    shipped++;
  } else if (parcel.status === "delivered") {
    delivered++;
  } else {
    returned++;
  }
}

console.log(`packed: ${packed}, shipped: ${shipped}, delivered: ${delivered}, returned: ${returned}`);
// packed: 1, shipped: 1, delivered: 0, returned: 2
```

`packed++` means "add 1 to `packed`".

---

## Loop, check, then call a helper that needs one variant

Put two earlier ideas together: a helper that needs one specific variant, and a loop that checks the status before calling it. Here the helper describes a shipped parcel, and the loop collects the answer for every shipped parcel.

```ts
type ShippedParcel = {
  status: "shipped";
  carrier: string;
};

type Parcel =
  | { status: "packed"; items: string[] }
  | ShippedParcel
  | { status: "returned"; reason: string };

function carrierText(parcel: ShippedParcel): string {
  return `via ${parcel.carrier}`;
}

const list: Parcel[] = [
  { status: "shipped", carrier: "Speedy" },
  { status: "packed", items: ["pen"] },
  { status: "shipped", carrier: "Rocket" },
];

const texts: string[] = [];
for (const parcel of list) {
  if (parcel.status === "shipped") {
    texts.push(carrierText(parcel));   // safe: parcel is a ShippedParcel here
  }
}
console.log(texts.join(" | "));   // via Speedy | via Rocket
```

---

## Watch out: variants are not interchangeable

```ts
type ShippedParcel = {
  status: "shipped";
  carrier: string;
};

type ReturnedParcel = {
  status: "returned";
  reason: string;
};

const r: ReturnedParcel = { status: "returned", reason: "damaged" };
const bad: ShippedParcel = r;   // ERROR
```

The compiler says: `Property 'carrier' is missing in type 'ReturnedParcel' but required in type 'ShippedParcel'.`

---

## Your turn 🎯

Open `exercises.md`. Same ideas with requests (idle, loading, success, error) instead of parcels. Run after every requirement. When something goes red, read the error: it names the exact problem.

**Remember:** one type per state means impossible states cannot be written. A move checks the current state and returns either a new state or the **same object** (nothing changed).
