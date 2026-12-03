# Day 39: Search Utility, Part 2: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A product search with four call forms and the right return type for each:

```
search("pen") -> Pen, Pencil Case
search("pen", 1) -> Pen
search(5, 10) -> Pencil Case, Stapler
search([4, 2]) -> Desk Lamp, Pencil Case
search("zzz") -> (none)
First product up to $5: 3
```

## What you'll learn
- Overloads with different argument counts
- A planned return type per call form
- Narrowing inside a longer implementation

## Before you start
Create `day39.ts`. Run with `npx tsx day39.ts`.

## Build it, step by step

### Step 1: Type and data
**Type this:**
```ts
type Product = { id: number; name: string; price: number };

const products: Product[] = [
  { id: 1, name: "Pen", price: 3 },
  { id: 2, name: "Pencil Case", price: 8 },
  { id: 3, name: "Notebook", price: 12 },
  { id: 4, name: "Desk Lamp", price: 35 },
  { id: 5, name: "Stapler", price: 9 },
];
```

### Step 2: Plan the signatures
**Type this:**
```ts
function search(query: string): Product[];
function search(query: string, limit: number): Product[];
function search(minPrice: number, maxPrice: number): Product[];
function search(ids: number[]): string[];
```
**Why:** one line per way of calling. The first three return products. The last one returns names. Nothing else is allowed.

### Step 3: Implementation, text forms
**Type this under the signatures:**
```ts
function search(
  first: string | number | number[],
  second?: number
): Product[] | string[] {
  if (typeof first === "string") {
    const matches: Product[] = [];
    for (const product of products) {
      if (product.name.toLowerCase().includes(first.toLowerCase())) {
        if (second === undefined || matches.length < second) {
          matches.push(product);
        }
      }
    }
    return matches;
  }
  return [];
}
```
**Why:** the parameters are wide enough for every form. For a text query, `second` is the optional limit. `second === undefined || matches.length < second` means "no limit, or we have not reached it yet". The temporary `return []` is replaced in the next steps.

### Step 4: The price range form
**Add this before `return [];`:**
```ts
  if (typeof first === "number") {
    const inRange: Product[] = [];
    if (second === undefined) {
      return inRange;
    }
    for (const product of products) {
      if (product.price >= first && product.price <= second) {
        inRange.push(product);
      }
    }
    return inRange;
  }
```
**Why:** the overloads say a number always comes with a second number, but inside the implementation `second` is optional, so TypeScript makes us check for `undefined` before comparing. Returning an empty list there is a safe fallback.

### Step 5: The ids form
**Replace `return [];` with this:**
```ts
  const names: string[] = [];
  for (const id of first) {
    for (const product of products) {
      if (product.id === id) {
        names.push(product.name);
      }
    }
  }
  return names;
```
**Why:** a string and a number have already returned, so `first` must be an array of numbers. For each id in the given order, find the product and collect its name.

### Step 6: A helper for printing, and the calls
**Type this below the function:**
```ts
function names(list: Product[]): string {
  if (list.length === 0) {
    return "(none)";
  }
  return list.map((p) => p.name).join(", ");
}

console.log('search("pen") ->', names(search("pen")));
console.log('search("pen", 1) ->', names(search("pen", 1)));
console.log("search(5, 10) ->", names(search(5, 10)));
console.log("search([4, 2]) ->", search([4, 2]).join(", "));
console.log('search("zzz") ->', names(search("zzz")));
console.log("First product up to $5:", search(0, 5)[0].price);
```
**You should see:** the six lines from the top of this page.
**Why:** `search("pen")` is a `Product[]`, so it fits `names`. `search([4, 2])` is a `string[]`, so it can use `.join` directly. If the overloads were missing, none of these lines would compile.

## Check yourself
Six lines of output matching the top of this page. Try `search(5)` (one number): `tsc` reports an error, because a number needs a second number.

## Recap
- Plan the call forms and return types first, then write signatures.
- Make extra parameters optional in the implementation and check for `undefined`.
- Handle one form at a time with `typeof` and an early `return`.
- Callers get exact types for each form.

## If something breaks
- **TS2769 "No overload matches this call":** your arguments do not fit any signature line.
- **TS2394 "not compatible with its implementation":** the implementation's parameters or return type are too narrow.
- **`search("pen", 1)` returns two products:** check the `matches.length < second` condition.
