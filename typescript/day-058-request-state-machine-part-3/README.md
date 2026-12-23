# Day 58: Exhaustive Checking with `assertNever`

**Time:** 15 minutes reading, then `exercises.md`.
Create `day58.ts`. Run it with `npx tsx day58.ts`. Check types with `npx tsc --noEmit --strict day58.ts`.

This page uses an **elevator**. The exercise uses requests, payments and shapes. Same ideas, different names, so you must think instead of copy. Every example runs on its own.

---

## 0. The idea

**Exhaustive** means: **every variant of a union is handled**. TypeScript can check this for you, so when you add a new variant, it shows you every place you forgot.

```
Elevator = stopped | moving | alarm      (3 variants)
a function must have a branch for all 3
```

---

## 1. A missing branch: the first warning

**What it does:** a function that must return a `string` has to return on every path.
**Input:** an `Elevator`. **Output:** a `string`.

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function text(e: Elevator): string {
  if (e.mode === "stopped") {
    return "stopped";
  } else if (e.mode === "moving") {
    return `moving to ${e.floor}`;
  }
}   // ERROR: the alarm variant is not handled
```

The compiler says: `Function lacks ending return statement and return type does not include 'undefined'.`

This only protects functions that **return** something. A function that returns `void` would say nothing. The next sections fix that.

---

## 2. Every check removes one variant

**What it does:** after you rule out a variant, TypeScript forgets it. When all are ruled out, nothing is left. The type of what is left is `never` ("no possible value").

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function check(e: Elevator): void {
  if (e.mode === "stopped") {
    const a: "stopped" = e.mode;
  } else if (e.mode === "moving") {
    const b: "moving" = e.mode;
  } else if (e.mode === "alarm") {
    const c: "alarm" = e.mode;
  } else {
    const nothingLeft: never = e;   // allowed: all three variants were ruled out
  }
}
```

---

## 3. `assertNever`: make "nothing is left" a rule

**What it does:** a tiny function that accepts only `never` and throws. You call it in the final `else`.
**Input:** a `never` (it can only be called when no variant is left). **Output:** it never returns.

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}
```

`JSON.stringify(value)` turns a value into JSON text, for example `JSON.stringify({ a: 1 })` gives `{"a":1}`. Here it puts the unexpected value into the error message.

Use it in the last `else`:

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}

function describe(e: Elevator): string {
  if (e.mode === "stopped") {
    return "stopped";
  } else if (e.mode === "moving") {
    return `moving to floor ${e.floor}`;
  } else if (e.mode === "alarm") {
    return `alarm: ${e.message}`;
  } else {
    return assertNever(e);   // compiles: e is never here
  }
}

console.log(describe({ mode: "moving", floor: 4 }));   // moving to floor 4
```

**Forget a branch.** Here the `alarm` branch is missing:

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}

function describe(e: Elevator): string {
  if (e.mode === "stopped") {
    return "stopped";
  } else if (e.mode === "moving") {
    return `moving to floor ${e.floor}`;
  } else {
    return assertNever(e);   // ERROR: e is still the alarm variant
  }
}
```

The compiler says: `Argument of type '{ mode: "alarm"; message: string; }' is not assignable to parameter of type 'never'.` It names the missing variant. Add the branch back and the error disappears.

---

## 4. Adding a new variant

**What it does:** the compiler gives you a to-do list.

Add a fourth variant to the union:

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string }
  | { mode: "maintenance"; until: string };
```

Every function that ends in `assertNever(e)` now shows a compile error. Each error points at a function that needs a new branch. Without `assertNever`, the new variant would pass silently into the wrong branch.

---

## 5. A safety net at run time

**What it does:** data typed as `any` can bypass the compiler. If a wrong value arrives, `assertNever` throws a clear message.
**Input:** a wrong value. **Output:** a caught error message.

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}

function describe(e: Elevator): string {
  if (e.mode === "stopped") {
    return "stopped";
  } else if (e.mode === "moving") {
    return `moving to floor ${e.floor}`;
  } else if (e.mode === "alarm") {
    return `alarm: ${e.message}`;
  } else {
    return assertNever(e);
  }
}

const sneaky: any = { mode: "flying" };
try {
  describe(sneaky);
} catch (error) {
  console.log("Caught:", error instanceof Error ? error.message : "unknown");
}
// Caught: Unhandled state: {"mode":"flying"}
```

`error instanceof Error` checks that the caught value is a real error before you read `.message`.

---

## 6. A yes/no function that handles every variant

**What it does:** several variants can share one answer with `||`.
**Input:** an `Elevator`. **Output:** `true` or `false`.

| Input | Output |
|---|---|
| `{ mode: "stopped" }` | `false` |
| `{ mode: "moving", floor: 2 }` | `true` |
| `{ mode: "alarm", message: "stuck" }` | `true` |

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}

function needsAttention(e: Elevator): boolean {
  if (e.mode === "stopped") {
    return false;
  } else if (e.mode === "moving" || e.mode === "alarm") {
    return true;
  } else {
    return assertNever(e);
  }
}

console.log(needsAttention({ mode: "stopped" }));                      // false
console.log(needsAttention({ mode: "alarm", message: "stuck" }));      // true
```

Adding a fourth variant makes this function show an error too, even though it returns a `boolean`.

---

## 7. A guard that checks unknown data against the whole union

**What it does:** data from outside is `unknown`. A guard turns it into an `Elevator`. Check the shared property first, then the data of each variant.
**Input:** an `unknown`. **Output:** `true` (and TypeScript now treats it as an `Elevator`) or `false`.

| Input | Output |
|---|---|
| `{ mode: "stopped" }` | `true` |
| `{ mode: "moving", floor: 3 }` | `true` |
| `{ mode: "moving" }` (no floor) | `false` |
| `{ mode: "flying" }` | `false` |
| `"stopped"` (text, not an object) | `false` |
| `null` | `false` |

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function isObject(value: unknown): value is object {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isElevator(value: unknown): value is Elevator {
  if (!isObject(value) || !("mode" in value)) {
    return false;
  }
  if (value.mode === "stopped") {
    return true;
  }
  if (value.mode === "moving") {
    return "floor" in value && typeof value.floor === "number";
  }
  if (value.mode === "alarm") {
    return "message" in value && isNonEmptyString(value.message);
  }
  return false;   // an unknown mode
}

console.log(isElevator({ mode: "moving", floor: 3 }));   // true
console.log(isElevator({ mode: "moving" }));             // false
console.log(isElevator(null));                           // false
```

**Watch out:** the compiler cannot check a guard for missing variants, because `value` is `unknown`. When you add a variant, update the guard by hand.

---

## 8. Process a list of unknown values: numbers, valid list, counts

**What it does:** goes through unknown values, prints one line each (with a number starting at 1), keeps the valid ones, and counts.
**Input:** an `unknown[]`. **Output:** numbered lines and a summary.

```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function isElevator(value: unknown): value is Elevator {
  return typeof value === "object" && value !== null && "mode" in value && (value.mode === "stopped" || value.mode === "moving" || value.mode === "alarm");
}

const incoming: unknown[] = [{ mode: "stopped" }, "oops", { mode: "moving", floor: 2 }, null];

const valid: Elevator[] = [];
for (let i = 0; i < incoming.length; i++) {
  const item = incoming[i];
  if (isElevator(item)) {
    console.log(`#${i + 1} ok: ${item.mode}`);
    valid.push(item);
  } else {
    console.log(`#${i + 1} invalid`);
  }
}
console.log("Valid:", valid.length, "Invalid:", incoming.length - valid.length);
// #1 ok: stopped
// #2 invalid
// #3 ok: moving
// #4 invalid
// Valid: 2 Invalid: 2
```

`i + 1` makes the numbers start at 1. Only values that pass the guard go into `valid`, so `valid` is a trusted `Elevator[]`.

---

## Recap
- Every check removes one variant. When none is left, the type is `never`.
- `assertNever(e)` in the final `else` turns a forgotten variant into a compile error.
- Adding a variant makes the compiler list every function that needs a new branch.
- `assertNever` also throws at run time if bad data slips through.
- A guard checks the shared property first, then each variant's data. It is not checked for completeness, so update it yourself.

**Next:** open `exercises.md`. Same ideas with requests, payments and shapes.
