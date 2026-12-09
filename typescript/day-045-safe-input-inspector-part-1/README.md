# Day 45: `unknown` (Part 1)

**Project today:** Safe input inspector, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- What `unknown` is, and how it differs from `any`
- Checking a value with `typeof` before you use it
- Telling real numbers from `NaN` with `Number.isFinite()`

Create `day45.ts` and run it with `npx tsx day45.ts`. To see compile errors, run `npx tsc --noEmit --strict day45.ts`.

---

**1. `unknown` means "I do not know what this is yet"**

Data that comes from outside your program (a form, a file, a message) can be anything. `unknown` is the type for a value you know nothing about. Like `any`, it accepts every value.

```ts
let input: unknown = 5;
input = "text";
input = [1, 2, 3];
input = null;
console.log(input);   // null
```

---

**2. You cannot use an `unknown` value until you check it**

This is the big difference from `any`. The compiler blocks every use until you have proved the type.

```ts
const input: unknown = "hello";
console.log(input.length);   // ERROR
```

The compiler says: `'input' is of type 'unknown'.` It does not crash at run time later. It stops you now.

---

**3. `unknown` versus `any`**

| | `any` | `unknown` |
|---|---|---|
| Accepts every value | yes | yes |
| Lets you use it without checking | yes (unsafe) | no (safe) |
| Can go into a `string` variable | yes (unsafe) | no, not without a check |

```ts
const input: unknown = "hello";
const text: string = input;   // ERROR
```

The compiler says: `Type 'unknown' is not assignable to type 'string'.`

Use `unknown` whenever you truly do not know the type. Avoid `any` (day 44).

---

**4. Check with `typeof`**

`typeof value` gives the kind of a value as text: `"string"`, `"number"`, `"boolean"` or `"undefined"`. Put it in an `if`. Inside the `if`, TypeScript **narrows** the type (day 42): `unknown` becomes the checked type.

```ts
function shout(input: unknown): string {
  if (typeof input === "string") {
    return input.toUpperCase();   // here input is string
  }
  return "not text";
}
console.log(shout("hello"));   // HELLO
console.log(shout(42));        // not text
```

Only inside the `if` can you call `.toUpperCase()`.

---

**5. Check several kinds in a row**

```ts
function kind(input: unknown): string {
  if (typeof input === "string") {
    return "text";
  }
  if (typeof input === "number") {
    return "number";
  }
  if (typeof input === "boolean") {
    return "boolean";
  }
  if (input === undefined) {
    return "missing";
  }
  if (input === null) {
    return "empty";
  }
  return "something else";
}
console.log(kind("a"));        // text
console.log(kind(7));          // number
console.log(kind(true));       // boolean
console.log(kind(undefined));  // missing
console.log(kind(null));       // empty
console.log(kind([1]));        // something else
```

Each `return` ends the function (day 4: early returns), so the next check only runs if the earlier ones failed.

---

**6. `typeof` and numbers: the `NaN` trap**

`NaN` means "not a number", and it is created by bad maths such as `0 / 0`. But `typeof NaN` is `"number"`. The same is true for `Infinity`.

```ts
console.log(typeof NaN);        // number
console.log(typeof Infinity);   // number
```

So a `typeof` check alone is not enough when you need a usable number.

---

**7. `Number.isFinite()` checks a usable number**

`Number.isFinite(value)` is `true` only for real numbers. It is `false` for `NaN`, `Infinity` and `-Infinity`. It also gives `false` for text, even `"5"`.

```ts
console.log(Number.isFinite(5));          // true
console.log(Number.isFinite(NaN));        // false
console.log(Number.isFinite(Infinity));   // false
console.log(Number.isFinite("5"));        // false
```

It does not narrow the type for the compiler, so combine it with `typeof`:

```ts
function half(input: unknown): string {
  if (typeof input === "number" && Number.isFinite(input)) {
    return String(input / 2);   // input is number here
  }
  return "not a usable number";
}
console.log(half(10));    // 5
console.log(half(NaN));   // not a usable number
```

`String(x)` turns a value into text.

---

**Recap**
- `unknown` is the safe type for values you do not know. It accepts everything but allows nothing until you check.
- `any` skips the checks. `unknown` forces them.
- `typeof x === "string"` (or `"number"`, `"boolean"`) narrows the type inside the `if`.
- `typeof NaN` is `"number"`. Use `Number.isFinite(x)` together with `typeof` to accept only real numbers.
- Check `null` with `=== null`, because `typeof null` is `"object"`.

**Next:** open `exercises.md` for today's project and challenges.
