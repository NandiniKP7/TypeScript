# Day 34: Callbacks, Part 2: Anonymous and Arrow Callbacks

**Project today:** Pricing Engine, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Anonymous functions: callbacks written right where you use them
- Arrow callbacks and their two body styles
- Callbacks that use variables from the code around them
- Passing two callbacks to one function

Create `day34.ts` and run it with `npx tsx day34.ts`.

---

**1. Anonymous callbacks**

Yesterday every callback had a name and was declared separately. If a callback is used only once, it is easier to write it **inline**: directly inside the call, with no name. A function without a name is called an **anonymous function**.

These two lines start from this helper, which you saw yesterday:

```ts
type NumberChange = (n: number) => number;

function applyAll(numbers: number[], change: NumberChange): number[] {
  const result: number[] = [];
  for (const n of numbers) {
    result.push(change(n));
  }
  return result;
}
```

Now pass an anonymous function:

```ts
console.log(
  applyAll([1, 2, 3], function (n: number): number {
    return n * 2;
  }).join(", ")
);
```

Prints: `2, 4, 6`

It is the same as passing a named `double`, except the function is written in place.

---

**2. Arrow callbacks**

An **arrow function** is a shorter way to write an anonymous function. It uses `=>` instead of the word `function`. When the callback type is known (here `NumberChange`), you do not need to write the parameter types. TypeScript fills them in.

```ts
console.log(applyAll([1, 2, 3], (n) => n * 2).join(", "));     // 2, 4, 6
console.log(applyAll([1, 2, 3], (n) => n + 100).join(", "));   // 101, 102, 103
```

Read it piece by piece:
- `(n)`: the parameter. TypeScript knows it is a `number`.
- `=>`: "goes to".
- `n * 2`: with no braces, this value is returned automatically.

---

**3. Two body styles**

Short body: no braces, one expression, automatic return.
Long body: braces `{ }`, any number of lines, and you **must write `return` yourself**.

```ts
console.log(
  applyAll([5, 15, 25], (n) => {
    if (n > 10) {
      return n - 10;
    }
    return n;
  }).join(", ")
);   // 5, 5, 15
```

**Watch out:** forgetting `return` in a long body is a common mistake.

```ts
applyAll([1, 2], (n) => { n * 2; });
```

```
error TS2345: Argument of type '(n: number) => void' is not assignable to parameter of type 'NumberChange'.
  Type 'void' is not assignable to type 'number'.
```

`void` means "this function returns nothing". The callback has to return a number, so TypeScript refuses it. Add `return`, or remove the braces.

TypeScript also checks the body using the known parameter type. `(n) => n.toUpperCase()` gives `error TS2339: Property 'toUpperCase' does not exist on type 'number'.`

---

**4. Callbacks can use outside variables**

A callback can read variables that exist where it was written.

```ts
const bonus = 7;
console.log(applyAll([1, 2, 3], (n) => n + bonus).join(", "));   // 8, 9, 10
```

The callback reads the variable **when it runs**, not when it is written. If the variable changes, the result changes.

```ts
let factor = 2;
console.log(applyAll([1, 2], (n) => n * factor).join(", "));   // 2, 4
factor = 10;
console.log(applyAll([1, 2], (n) => n * factor).join(", "));   // 10, 20
```

---

**5. Choosing between named and inline**

- **Inline arrow:** short, used once, easy to read in place.
- **Named function:** used in several places, or long enough that a name helps explain it.

If the inline callback grows past about three lines, give it a name.

---

**6. Two callbacks in one function**

A function can take several callbacks. A common pair is "which items?" and "what to do with them?".

```ts
function applyIf(
  numbers: number[],
  test: (n: number) => boolean,
  change: NumberChange
): number[] {
  const result: number[] = [];
  for (const n of numbers) {
    if (test(n)) {
      result.push(change(n));
    } else {
      result.push(n);
    }
  }
  return result;
}

console.log(applyIf([4, 15, 8, 23], (n) => n > 10, (n) => n * 2).join(", "));   // 4, 30, 8, 46
```

Only numbers above 10 are changed. The others are copied as they are.

---

**Recap**
```ts
type NumberChange = (n: number) => number;

function applyAll(numbers: number[], change: NumberChange): number[] {
  const result: number[] = [];
  for (const n of numbers) {
    result.push(change(n));
  }
  return result;
}

// 1. Named function (Day 33)
function double(n: number): number {
  return n * 2;
}
applyAll([1, 2, 3], double);

// 2. Anonymous function (no name, written in place)
applyAll([1, 2, 3], function (n: number): number {
  return n * 2;
});

// 3. Arrow function, long body
applyAll([1, 2, 3], (n) => {
  return n * 2;
});

// 4. Arrow function, short body
applyAll([1, 2, 3], (n) => n * 2);

```
- An anonymous function has no name and is written where it is used.
- Arrow callbacks: `(n) => n * 2`. Parameter types come from the callback type.
- Short body returns automatically. A body in `{ }` needs `return`.
- A callback can read outside variables, at the moment it runs.
- A function can take more than one callback.

**Next:** open `exercises.md` for today's project and challenges.
