# Day 53: Custom Type Guards (Part 1): Primitive Guards

**Project today:** External user validator, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Why a function that returns `boolean` does not narrow
- The type predicate `value is Type`
- Writing reusable guards for text, numbers and booleans

Create `day53.ts` and run it with `npx tsx day53.ts`. To see compile errors, run `npx tsc --noEmit --strict day53.ts`.

---

**1. The problem: the compiler does not see inside functions**

You have written the same `typeof` checks many times. It is natural to put them into a function. But a function that returns `boolean` does not teach the compiler anything.

```ts
function isText(value: unknown): boolean {
  return typeof value === "string";
}

const input: unknown = "hello";
if (isText(input)) {
  console.log(input.toUpperCase());   // ERROR
}
```

The compiler says: `'input' is of type 'unknown'.` It only sees `boolean`. It does not know what `true` means.

---

**2. The fix: a type predicate**

A **type guard** is a function that checks a value and tells the compiler what it found. You write the special return type `value is Type`. It is called a **type predicate**. It means: "if this function returns `true`, then `value` is of this type."

```ts
function isText(value: unknown): value is string {
  return typeof value === "string";
}

const input: unknown = "hello";
if (isText(input)) {
  console.log(input.toUpperCase());   // HELLO   (input is string here)
}
```

Read the return type: `value is string`. The word before `is` must be the name of the parameter. Inside, you still return a plain `true` or `false`.

---

**3. The `else` branch**

With a union, the guard narrows both branches.

```ts
function isText(value: unknown): value is string {
  return typeof value === "string";
}

function show(input: string | number): string {
  if (isText(input)) {
    return input.toUpperCase();   // string
  }
  return input.toFixed(1);        // number
}
console.log(show("ab"));   // AB
console.log(show(3));      // 3.0
```

---

**4. A small toolbox of primitive guards**

Write the guards once. Reuse them everywhere.

```ts
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

console.log(isFiniteNumber(5));         // true
console.log(isFiniteNumber(NaN));       // false
console.log(isNonEmptyString("  "));    // false
console.log(isBoolean(false));          // true
```

A guard can be stricter than its type. `isFiniteNumber` says `value is number`, but it also rejects `NaN` and `Infinity`.

---

**5. Guards and `filter`**

On day 18 you saw that `filter` can use a type predicate. Now you can pass your own guard, and the result list gets the right type.

```ts
function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

const mixed: unknown[] = ["a", 4, NaN, 7, null];
const numbers: number[] = mixed.filter(isFiniteNumber);
console.log(numbers);   // [ 4, 7 ]
```

`numbers` is a real `number[]`, with no extra checks needed.

---

**6. Early return style**

Guards also work well as "stop here if it is wrong" lines.

```ts
function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function double(value: unknown): string {
  if (!isFiniteNumber(value)) {
    return "not a usable number";
  }
  return String(value * 2);   // value is number here
}
console.log(double(21));      // 42
console.log(double("21"));    // not a usable number
```

---

**7. A guard must tell the truth**

The compiler **trusts** your predicate. It does not check that your code inside matches the promise. A wrong guard brings back the bugs that types should prevent.

```ts
function isText(value: unknown): value is string {
  return true;   // lies
}
const input: unknown = 5;
if (isText(input)) {
  console.log(input.toUpperCase());   // compiles, but crashes
}
```

Prints the run-time error: `TypeError: input.toUpperCase is not a function`. Test your guards with good and bad values.

---

**Recap**
- A function returning `boolean` does not narrow. A type predicate `value is Type` does.
- The name before `is` is the parameter name. The function body returns `true` or `false`.
- Build small reusable guards: `isString`, `isFiniteNumber`, `isBoolean`, `isNonEmptyString`.
- They work in `if`, `else`, early returns and with `filter`.
- The compiler trusts a guard, so make sure it is correct.

**Next:** open `exercises.md` for today's project and challenges.
