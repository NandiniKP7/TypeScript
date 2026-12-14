# Day 50: Type Narrowing with `typeof` and Control Flow (Part 1)

**Project today:** Payment processor, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- What narrowing is, and why unions need it
- Narrowing with `typeof`
- How the compiler follows `if`, `else`, early `return`, `?:`, `&&` and assignments

Create `day50.ts` and run it with `npx tsx day50.ts`. To see compile errors, run `npx tsc --noEmit --strict day50.ts`.

---

**1. Narrowing: from "one of several" to "exactly this one"**

A union value could be several types. **Narrowing** means the compiler works out, at a certain line, that it must be only one of them. The compiler reads your checks and follows the flow of your code. Inside a checked block, the type is smaller.

```ts
function show(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();   // value: string
  }
  return value.toFixed(1);        // value: number
}
console.log(show("ab"));   // AB
console.log(show(3));      // 3.0
```

Outside any check, `value` is still `string | number`.

---

**2. What `typeof` can say**

`typeof x` gives one of these texts for the values you use in this course:

| Value | `typeof` gives |
|---|---|
| `"hi"` | `"string"` |
| `5` | `"number"` |
| `true` | `"boolean"` |
| `undefined` | `"undefined"` |
| a function | `"function"` |
| an object, an array, or `null` | `"object"` |

TypeScript understands each of these checks and narrows the type.

---

**3. Three or more members**

Check one member at a time. The last one is left over, and the compiler knows it.

```ts
function describe(value: string | number | boolean): string {
  if (typeof value === "string") {
    return `text ${value}`;
  } else if (typeof value === "number") {
    return `number ${value}`;
  }
  return value ? "yes" : "no";   // only boolean is left here
}
console.log(describe("a"));    // text a
console.log(describe(2));      // number 2
console.log(describe(false));  // no
```

---

**4. Early returns make the rest simpler**

After an `if` that returns, the compiler removes that type from what is left. You wrote this on day 49.

```ts
function label(value: string | undefined): string {
  if (typeof value === "undefined") {
    return "none";
  }
  return value.trim();   // value: string
}
console.log(label(undefined));   // none
console.log(label("  hi  "));    // hi
```

`typeof value === "undefined"` and `value === undefined` do the same job.

---

**5. Narrowing inside `?:` and `&&`**

The same rules work inside one expression. The part after `&&` or `?` only runs when the check passed.

```ts
function twice(value: string | number): number {
  return typeof value === "number" ? value * 2 : value.length * 2;
}
console.log(twice(4));       // 8
console.log(twice("abc"));   // 6

function isBig(value: string | number | undefined): boolean {
  return typeof value === "number" && value > 100;
}
console.log(isBig(500));         // true
console.log(isBig(undefined));   // false
```

In `isBig`, `value > 100` is only evaluated when `value` is already a number.

---

**6. Narrowing by assignment**

When you assign a value to a variable with a union type, the compiler remembers the assigned type until the next assignment.

```ts
let id: string | number = "A-1";
console.log(id.toUpperCase());   // A-1   (id is string here)
id = 5;
console.log(id.toFixed(1));      // 5.0   (id is number now)
```

---

**7. Checking functions**

`typeof x === "function"` narrows to a callable value.

```ts
function resolve(value: (() => string) | string): string {
  return typeof value === "function" ? value() : value;
}
console.log(resolve("plain"));          // plain
console.log(resolve(() => "computed"));  // computed
```

---

**8. Watch out**

- `typeof` checks one variable at a time. Checking `typeof a` does not narrow `b`.
- `typeof null` is `"object"`. Use `=== null` for `null` (day 45).
- A misspelled `typeof` name is caught. Writing `typeof x === "strnig"` gives `This comparison appears to be unintentional because the types ... and '"strnig"' have no overlap.`

---

**Recap**
- Narrowing means the compiler makes a union smaller where your checks prove it.
- `typeof x === "string"` (or `"number"`, `"boolean"`, `"undefined"`, `"function"`) narrows `x`.
- The compiler follows `if` / `else`, early `return`, `?:`, `&&` and assignments.
- After a returning `if`, the checked type is removed from what remains.

**Next:** open `exercises.md` for today's project and challenges.
