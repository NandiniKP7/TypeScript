# Day 38: Search Utility, Part 1: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
One `search` function that works two ways, with a different return type for each:

```
Matches for pen: Pen, Pencil
Match count: 2
Item at 2: Notebook
Item at 9: Not found
Upper: PEN
Matches for zzz: 0
```

## What you'll learn
- Overload signatures plus one implementation
- Choosing the return type by input form
- `typeof` checks inside the implementation

## Before you start
Create `day38.ts`. Run with `npx tsx day38.ts`.

## Build it, step by step

### Step 1: The data
**Type this:**
```ts
const catalog: string[] = ["Pen", "Pencil", "Notebook", "Lamp", "Stapler"];
```
**Why:** the list our search looks through.

### Step 2: The two overload signatures
**Type this:**
```ts
function search(query: string): string[];
function search(position: number): string;
```
**Why:** these two lines are the contract for callers. A text gives back a list. A number gives back one text. There are no `{ }` and no code yet. TypeScript will report an error until the implementation exists.

### Step 3: The implementation, number form first
**Type this right under the two signatures:**
```ts
function search(input: string | number): string[] | string {
  if (typeof input === "number") {
    if (input < 0 || input >= catalog.length) {
      return "Not found";
    }
    return catalog[input];
  }
  return [];
}
```
**Why:** `input` can be a string or a number, so the types are wide. The `typeof` check handles the number case and returns. Outside the `if`, `input` must be a string. The temporary `return []` will be replaced in the next step.

### Step 4: The string form
**Replace `return [];` with this:**
```ts
  const matches: string[] = [];
  for (const item of catalog) {
    if (item.toLowerCase().includes(input.toLowerCase())) {
      matches.push(item);
    }
  }
  return matches;
```
**Why:** both the item and the query are made lower case, so `"pen"` matches `"Pen"` and `"Pencil"`. Because the number case already returned, TypeScript knows `input` is a string here, so `.toLowerCase()` is allowed.

### Step 5: Use it
**Type this at the bottom:**
```ts
const matches = search("pen");
console.log("Matches for pen:", matches.join(", "));
console.log("Match count:", matches.length);
console.log("Item at 2:", search(2));
console.log("Item at 9:", search(9));
```
**You should see:**
```
Matches for pen: Pen, Pencil
Match count: 2
Item at 2: Notebook
Item at 9: Not found
```
**Why:** `search("pen")` is a `string[]`, so `.join` and `.length` work. `search(2)` is a `string`.

### Step 6: Prove the types
**Type this:**
```ts
console.log("Upper:", search(0).toUpperCase());
console.log("Matches for zzz:", search("zzz").length);
```
**You should see:**
```
Upper: PEN
Matches for zzz: 0
```
**Why:** `search(0)` is a `string`, so `.toUpperCase()` compiles. Without the overloads the result would be `string | string[]` and TypeScript would refuse it. Try deleting the two overload lines and see the error.

## Check yourself
Six lines of output, matching the top of this page. Also try `search(true)`: `tsc` should say `No overload matches this call.`

## Recap
- Overload signatures describe the allowed ways to call.
- The implementation has wide types and a body.
- `typeof` decides which form was used.
- Callers get an exact type for each form.

## If something breaks
- **TS2394 "overload signature is not compatible":** the implementation's parameter or return type is too narrow. Make it a union of everything the overloads use.
- **"Function implementation is missing or not immediately following the declaration":** something sits between the overload lines and the implementation. Keep them together.
- **`Item at 9` prints `undefined`:** you skipped the range check before `catalog[input]`.
