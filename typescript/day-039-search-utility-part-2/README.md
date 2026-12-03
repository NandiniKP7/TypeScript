# Day 39: Function Overloads, Part 2: Counts, Order and Return Behavior

**Project today:** Search Utility, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Overloads with different numbers of arguments
- Why the order of overload signatures matters
- Designing the return type for each input form
- When overloads are not needed

Create `day39.ts` and run it with `npx tsx day39.ts`.

---

**1. Overloads with different numbers of arguments**

Overload signatures can have different parameter lists, not only different types. The implementation then marks the extra parameter as optional (`?`, Day 31) and checks whether it was given.

```ts
function greet(name: string): string;
function greet(name: string, times: number): string[];
function greet(name: string, times?: number): string | string[] {
  if (times === undefined) {
    return "Hello, " + name;
  }
  const result: string[] = [];
  for (let i = 0; i < times; i++) {
    result.push("Hello, " + name);
  }
  return result;
}

console.log(greet("Ana"));                  // Hello, Ana
console.log(greet("Ana", 2).join(" / "));   // Hello, Ana / Hello, Ana
```

Read it piece by piece:
- One argument gives a `string`. Two arguments give a `string[]`.
- In the overloads, `times` is required in the second form. In the implementation it is `times?`, because it is missing in the first form.
- `times === undefined` tells the implementation which form was used.

---

**2. Same return type, different parameter lists**

Overloads are also a way to document the allowed call shapes, even when the return type is the same.

```ts
function range(end: number): number[];
function range(start: number, end: number): number[];
function range(a: number, b?: number): number[] {
  let start = 0;
  let end = a;
  if (b !== undefined) {
    start = a;
    end = b;
  }
  const result: number[] = [];
  for (let i = start; i < end; i++) {
    result.push(i);
  }
  return result;
}

console.log(range(4).join(","));      // 0,1,2,3
console.log(range(2, 5).join(","));   // 2,3,4
```

With one argument, that argument is the end. With two, they are the start and the end. The compiler also checks the count: `range()` gives `error TS2554: Expected 1-2 arguments, but got 0.`

---

**3. Order matters**

When you call an overloaded function, TypeScript reads the signatures **from top to bottom** and uses the **first one that fits**. Put the most specific signature first.

```ts
function pick(value: string | number): number;
function pick(value: string): string;
function pick(value: string | number): string | number {
  return value;
}

const r = pick("a");
r.toUpperCase();
```

```
error TS2339: Property 'toUpperCase' does not exist on type 'number'.
```

A string also fits `string | number`, so the first line matches every call. The more exact second signature is never used. Swap the two lines and `pick("a")` is correctly a `string`.

---

**4. Design the return type for each input form**

Before you write the signatures, make a small plan. For every way the function can be called, decide what it should return.

| Called with | Returns |
|---|---|
| `(query: string)` | `Product[]`, every match |
| `(query: string, limit: number)` | `Product[]`, at most `limit` matches |
| `(min: number, max: number)` | `Product[]`, prices in the range |
| `(ids: number[])` | `string[]`, the names |

Then write one signature per row. The implementation must be wide enough to accept every row and return anything the rows return.

---

**5. Some code does not need overloads**

If the return type is the same for every input, a union or an optional parameter is simpler.

```ts
function label(value: string | number): string {
  return "L:" + value;
}
```

Use overloads when **the return type depends on the input**. If callers would otherwise have to check the result before using it, overloads help.

**Watch out:** overloads add more code to read. If one signature with optional parameters is enough, use that.

---

**Recap**

- Overloads can differ in parameter count as well as types.
- Make later parameters optional in the implementation and check for `undefined`.
- TypeScript picks the **first** signature that fits, so put specific ones first.
- Plan the input forms and their return types before you write signatures.
- Use overloads only when the return type depends on the input.

**Next:** open `exercises.md` for today's project and challenges.
