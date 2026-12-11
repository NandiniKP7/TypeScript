# Day 47: `void` and `never` (Core Types, Part 1)

**Project today:** Safe result processor, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- `void`: a function that finishes and returns nothing useful
- `never`: a function that never finishes normally
- `throw`, and `try` / `catch` to handle a thrown error

Create `day47.ts` and run it with `npx tsx day47.ts`. To see compile errors, run `npx tsc --noEmit --strict day47.ts`.

---

**1. `void` reinforcement**

You met `void` on day 37. A `void` function does its job (like printing) and gives back no useful value.

```ts
function report(message: string): void {
  console.log(`[report] ${message}`);
}
report("saved");   // [report] saved
```

The compiler stops you from returning a real value from a `void` function:

```ts
function report(message: string): void {
  return 5;   // ERROR
}
```

The compiler says: `Type 'number' is not assignable to type 'void'.`

---

**2. Do not use the result of a `void` function**

```ts
function report(message: string): void {
  console.log(message);
}
const result = report("hi");   // prints hi
console.log(result);           // undefined
```

`result` is `undefined`, and its type is `void`. A `void` result is not meant to be used.

---

**3. A `void` callback may return something**

A function type `() => void` says "the caller will ignore any result". So a function that returns a value can still be passed where `() => void` is expected.

```ts
function run(task: () => void): void {
  task();
}
run(() => 5);                          // allowed: the 5 is ignored
run(() => console.log("running"));     // running
```

---

**4. `throw` stops the program**

`throw new Error("message")` creates an error and stops the normal flow. The program ends with that error, unless something catches it.

```ts
function check(age: number): number {
  if (age < 0) {
    throw new Error("age cannot be negative");
  }
  return age;
}
console.log(check(5));   // 5
check(-1);               // crashes: Error: age cannot be negative
```

---

**5. `try` and `catch`**

Put risky code in `try`. If something throws, the program jumps to `catch` and continues after it.

```ts
function check(age: number): number {
  if (age < 0) {
    throw new Error("age cannot be negative");
  }
  return age;
}
try {
  console.log(check(-1));
} catch (error) {
  console.log("Caught:", String(error));   // Caught: Error: age cannot be negative
}
console.log("still running");              // still running
```

The thrown value in `catch (error)` has the type `unknown` in strict mode (day 45), so you cannot use it before checking. `String(error)` is always safe, and it turns an error into the text `Error: <message>`.

---

**6. `never`: a function that does not finish**

`never` is the return type of a function that **never returns**: it always throws, or loops forever. There is no value to give back, not even `undefined`.

```ts
function fail(message: string): never {
  throw new Error(message);
}
```

A function that says it returns `never` cannot reach its end. The compiler checks it:

```ts
function fail(message: string): never {
  console.log(message);
}   // ERROR
```

The compiler says: `A function returning 'never' cannot have a reachable end point.`

---

**7. `never` helps the compiler follow your code**

After a call to a `never` function, the compiler knows nothing below it runs. So a path that ends in `fail(...)` needs no `return`.

```ts
function fail(message: string): never {
  throw new Error(message);
}

function safeDivide(a: number, b: number): number {
  if (b === 0) {
    fail("cannot divide by zero");
  }
  return a / b;
}
console.log(safeDivide(10, 2));   // 5
```

---

**8. `never` also means "no possible value"**

A variable of type `never` can hold nothing at all.

```ts
const nothing: never = 5;   // ERROR
```

The compiler says: `Type '5' is not assignable to type 'never'.` You will use this later to prove that all cases are handled.

| Type | Does the function finish? | What does it return? |
|---|---|---|
| `void` | yes | nothing useful |
| `never` | no | nothing, it never gets there |

---

**Recap**
- `void`: finishes, no useful result. A `() => void` callback may ignore a result.
- `throw new Error(...)` stops the flow. `try` / `catch` handles it and the program continues.
- `never`: the function never finishes normally (it throws or loops forever).
- After a `never` call, the compiler knows the code below does not run.
- A value of type `never` cannot exist.

**Next:** open `exercises.md` for today's project and challenges.
