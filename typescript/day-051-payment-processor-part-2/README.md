# Day 51: Narrowing with Equality, `in` and `Array.isArray` (Part 2)

**Project today:** Payment processor, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Narrowing with `===` and `!==`
- Narrowing object unions with `in`
- Narrowing "one item or a list of items" with `Array.isArray()`, and checking every element

Create `day51.ts` and run it with `npx tsx day51.ts`. To see compile errors, run `npx tsc --noEmit --strict day51.ts`.

---

**1. Equality narrows exact-word unions**

On day 49 you saw a union of exact words. After a `===` check, the compiler knows which word is left.

```ts
type Method = "cash" | "card" | "transfer";

function fee(method: Method, amount: number): number {
  if (method === "cash") {
    return 0;
  }
  if (method === "card") {
    return (amount * 2) / 100;
  }
  return 1;   // only "transfer" is left
}
console.log(fee("cash", 50));       // 0
console.log(fee("card", 50));       // 1
console.log(fee("transfer", 50));   // 1
```

`type Method = ...` gives the union a name (a type alias, day 32).

---

**2. A wrong word is an error**

The compiler also checks your comparisons.

```ts
type Method = "cash" | "card" | "transfer";
function check(method: Method): number {
  if (method === "crypto") {   // ERROR
    return 1;
  }
  return 2;
}
```

The compiler says: `This comparison appears to be unintentional because the types 'Method' and '"crypto"' have no overlap.` This protects you from typos.

---

**3. Several equality checks with `||`**

```ts
type Method = "cash" | "card" | "transfer";
function isInstant(method: Method): boolean {
  return method === "cash" || method === "card";
}
console.log(isInstant("card"));       // true
console.log(isInstant("transfer"));   // false
```

---

**4. `null` and `undefined`: equality and truthiness**

You used both on day 42. Both narrow.

```ts
function show(note: string | null | undefined): string {
  if (note === null || note === undefined) {
    return "no note";
  }
  return note;   // string
}
function showShort(note: string | null | undefined): string {
  if (note) {
    return note;   // string, and not empty
  }
  return "no note";
}
console.log(show(null));        // no note
console.log(showShort(""));     // no note
```

Remember: the truthy version (`if (note)`) also removes the empty text `""`.

---

**5. `in` narrows object unions**

Use `"property" in value` when each member of the union has a property that the others do not have.

```ts
type CardPayment = { cardLast4: string };
type TransferPayment = { iban: string };

function describe(payment: CardPayment | TransferPayment): string {
  if ("cardLast4" in payment) {
    return `card ending ${payment.cardLast4}`;
  }
  return `transfer from ${payment.iban}`;
}
console.log(describe({ cardLast4: "4242" }));   // card ending 4242
console.log(describe({ iban: "DE001" }));       // transfer from DE001
```

---

**6. One item or a list: `Array.isArray()`**

Sometimes a value is "a single thing or a list of things". `Array.isArray` separates them.

```ts
type Amount = string | number;

function count(input: Amount | Amount[]): number {
  if (Array.isArray(input)) {
    return input.length;   // input: Amount[]
  }
  return 1;                // input: Amount
}
console.log(count(["5", 10, "x"]));   // 3
console.log(count(25));               // 1
```

---

**7. Check every element**

An array can hold bad items. Check each one as you go. A `for...of` loop with early checks is the clearest.

```ts
type Amount = string | number;

function sumParts(parts: Amount[]): number {
  let total = 0;
  for (const part of parts) {
    const n = typeof part === "number" ? part : Number(part);
    if (!Number.isFinite(n)) {
      continue;   // skip a bad part
    }
    total += n;
  }
  return total;
}
console.log(sumParts([10, "20", "x"]));   // 30
```

The `?:` narrows `part` in each branch: `part` is a `number` before the colon and a `string` after it. Remember day 46: when the type is `unknown`, `Array.isArray` gives an array of unchecked items, so put it in `unknown[]` first.

---

**Recap**
- `===` against an exact word removes that word from the union. The rest stays for the next lines.
- The compiler rejects comparisons that can never be true.
- `"prop" in value` narrows an object union when the members have different property names.
- `Array.isArray(x)` splits "one or a list". Check each element of the list yourself.

**Next:** open `exercises.md` for today's project and challenges.
