# Day 52: Narrowing with `instanceof` and Choosing a Check (Part 3)

**Project today:** Payment processor, part 3 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- `instanceof`: checking what kind of object a value is
- Narrowing `Date | string` and `Error | string`
- Choosing the right check for each kind of value

Create `day52.ts` and run it with `npx tsx day52.ts`. To see compile errors, run `npx tsc --noEmit --strict day52.ts`.

---

**1. A quick look at `Date`**

`Date` is a built-in type for a moment in time. You create one with `new Date(...)`. The word `new` builds a fresh object of a kind.

```ts
const moment = new Date("2025-03-01T10:00:00Z");
console.log(moment.toISOString());   // 2025-03-01T10:00:00.000Z
console.log(moment.getUTCFullYear());   // 2025
```

An unreadable text gives an **invalid date**. Its `getTime()` is `NaN`, which you can test with `Number.isNaN`.

```ts
const broken = new Date("soon");
console.log(broken.getTime());                    // NaN
console.log(Number.isNaN(broken.getTime()));      // true
```

---

**2. `instanceof` checks the kind of object**

`value instanceof Date` is `true` when the value was created as a `Date`. It is the check for built-in object kinds, such as `Date`, `Error` and `Array`.

```ts
const moment = new Date("2025-03-01T10:00:00Z");
console.log(moment instanceof Date);   // true
console.log(moment instanceof Array);   // false
console.log([1, 2] instanceof Array);  // true
console.log({} instanceof Date);       // false
```

---

**3. It narrows too**

```ts
function dayOf(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);   // value: Date
  }
  return value;                                // value: string
}
console.log(dayOf(new Date("2025-03-01T10:00:00Z")));   // 2025-03-01
console.log(dayOf("2025-04-02"));                       // 2025-04-02
```

---

**4. Errors: `Error | string` and `unknown`**

You can `throw` any value, not only an `Error`. In `catch`, the value is `unknown` (day 47). `instanceof Error` is the standard way to tell if it is a real error. A real error has a `message`.

```ts
function describeFailure(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return "unknown failure";
}

try {
  throw new Error("boom");
} catch (error) {
  console.log(describeFailure(error));   // boom
}
try {
  throw "plain text";
} catch (error) {
  console.log(describeFailure(error));   // plain text
}
```

---

**5. `instanceof` only works on objects**

A text or a number is not an object, so `instanceof` makes no sense for them. The compiler stops it.

```ts
function check(value: string | number): boolean {
  return value instanceof Date;   // ERROR
}
```

The compiler says: `The left-hand side of an 'instanceof' expression must be of type 'any', an object type or a type parameter.` For text and numbers, use `typeof`.

---

**6. Which check for which value?**

| You want to know... | Use | Example |
|---|---|---|
| Is it text, a number or a boolean? | `typeof` | `typeof x === "string"` |
| Is it exactly this value or word? | `===` | `method === "cash"` |
| Is it `null` or `undefined`? | `=== null` / `=== undefined` | `note === null` |
| Is it a list? | `Array.isArray` | `Array.isArray(x)` |
| Does the object have this property? | `in` | `"email" in c` |
| Is it a `Date` or an `Error`? | `instanceof` | `e instanceof Error` |

---

**7. Narrowing follows your code**

Many checks can be combined. The compiler follows `if`, `else`, early `return`, `&&`, `||`, `?:` and `throw`. A `throw` ends the path too, so the code after a throwing `if` has a smaller type.

```ts
function dateOrFail(value: Date | string): Date {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error("bad date");
  }
  return date;
}
console.log(dateOrFail("2025-03-01").toISOString());   // 2025-03-01T00:00:00.000Z
```

---

**Recap**
- `x instanceof Date` (or `Error`, `Array`) checks the kind of an object and narrows it.
- It works only on objects. Use `typeof` for text, numbers and booleans.
- In `catch`, the error is `unknown`: use `instanceof Error`, then `typeof` for thrown text.
- Pick the check by the kind of value: `typeof`, `===`, `Array.isArray`, `in`, `instanceof`.

**Next:** open `exercises.md` for today's project and challenges.
