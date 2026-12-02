# Day 38: Function Overloads, Part 1: One Name, Several Call Forms

**Project today:** Search Utility, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Why a function might need several call signatures
- Writing overload signatures and one implementation signature
- How TypeScript picks the return type from the way you call
- A small preview of `|` (union) types and checking a value's kind

Create `day38.ts` and run it with `npx tsx day38.ts`.

---

**1. The problem: one function, two kinds of input**

Sometimes the same job can be asked in two ways. A lookup might take one number (one answer) or an array of numbers (many answers). The return type then depends on the input.

Two new pieces of syntax first (both get full lessons later):
- `number | number[]` means "a number **or** an array of numbers". The `|` is read as "or". This is called a **union type**.
- `typeof input === "number"` is `true` when `input` is a number. Inside that `if`, TypeScript knows `input` is a number. This is called **narrowing**.

```ts
const names = ["Ana", "Ben", "Cara"];

function lookupLoose(input: number | number[]): string | string[] {
  if (typeof input === "number") {
    return names[input];
  }
  const result: string[] = [];
  for (const i of input) {
    result.push(names[i]);
  }
  return result;
}

const one = lookupLoose(1);
console.log(one.toUpperCase());
```

```
error TS2339: Property 'toUpperCase' does not exist on type 'string | string[]'.
```

The function always says "a string or an array of strings", even when you passed one number. TypeScript cannot tell which one you got, so you would have to check every time.

---

**2. Overloads: a precise return type per call form**

An **overload** is an extra signature (a line that describes one allowed way to call). You write one line per call form, with no body, then one real function.

```ts
function lookup(id: number): string;
function lookup(ids: number[]): string[];
function lookup(input: number | number[]): string | string[] {
  if (typeof input === "number") {
    return names[input];
  }
  const result: string[] = [];
  for (const i of input) {
    result.push(names[i]);
  }
  return result;
}

const a = lookup(1);
const b = lookup([0, 2]);
console.log(a.toUpperCase());   // BEN
console.log(b.join(", "));      // Ana, Cara
```

Read it piece by piece:
- The first two lines are the **overload signatures**. They end with `;` and have no `{ }`. Each one is a promise to callers: "give me a number, get a string" and "give me an array, get an array".
- The third is the **implementation**: the only one with a body. It must handle every form, so its types are wide (`number | number[]`).
- Now `lookup(1)` is a `string` and `lookup([0, 2])` is a `string[]`. No extra checks needed.

---

**3. Callers only see the overloads**

The implementation signature is **not** a way to call the function. Only the overload lines count.

```ts
lookup("Ana");
lookup(true);
```

```
error TS2769: No overload matches this call.
```

TypeScript lists what it tried and why each did not fit. If you see this error, compare your arguments with the overload lines.

---

**4. The implementation must fit every overload**

If an overload promises something the implementation cannot handle, TypeScript reports it.

```ts
function broken(id: number): string;
function broken(flag: boolean): string;
function broken(input: number): string {
  return "x";
}
```

```
error TS2394: This overload signature is not compatible with its implementation signature.
```

The second signature accepts a `boolean`, but the implementation only accepts a `number`.

Rules to remember:
- Write all overload signatures **directly above** the implementation, with nothing between them.
- Overloads have no body. Only the last one has `{ }`.
- The implementation's parameters and return type must be wide enough for all overloads.

---

**5. Checking what you received**

Inside the implementation you decide what to do for each form. Two checks are enough for today:
- `typeof value === "number"` or `"string"`
- `Array.isArray(value)`, which is `true` for an array (`typeof` cannot tell arrays apart from other objects)

```ts
function describe(value: number | string | number[]): string {
  if (typeof value === "number") {
    return "number " + value;
  }
  if (typeof value === "string") {
    return "string " + value;
  }
  return "array of " + value.length;
}

console.log(describe(5), describe("hi"), describe([1, 2]));
// number 5 string hi array of 2

function kind(value: number | number[]): string {
  if (Array.isArray(value)) {
    return "array";
  }
  return "number";
}

console.log(kind([1]), kind(1));   // array number
```

Each `if` with `return` removes one possibility. After the number and string checks, only the array remains, so `value.length` is allowed on the last line.

---

**Recap**

- Overloads give one function several allowed call forms, each with its own return type.
- Write overload signatures (no body), then one implementation with wide types.
- Callers see only the overload signatures. A call that matches none is an error.
- `A | B` means "A or B". `typeof` and `Array.isArray` let you check which one you have.

**Next:** open `exercises.md` for today's project and challenges.
