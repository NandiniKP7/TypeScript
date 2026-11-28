# Day 33: Callbacks, Part 1: Passing Functions to Functions

**Project today:** Pricing Engine, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Passing a function as an argument
- What a callback is, and who decides when it runs
- How to type a callback parameter
- The difference between `double` and `double()`

Create `day33.ts` and run it with `npx tsx day33.ts`.

---

**1. A function as an argument**

On Day 32 you learned that a function is a value. Values can be passed to other functions, so functions can be passed too. A function that you pass into another function is called a **callback**. The function that receives it will "call it back" when it needs it.

```ts
function double(n: number): number {
  return n * 2;
}

function applyTo(value: number, change: (n: number) => number): number {
  return change(value);
}

console.log(applyTo(5, double));   // 10
```

Read it piece by piece:
- `change: (n: number) => number`: the second parameter is itself a function that takes a number and returns a number. This is the **type of the callback**.
- `change(value)`: `applyTo` calls the function it was given.
- `applyTo(5, double)`: we pass `double` itself. There are **no parentheses** after `double`.

You have already used callbacks: `map`, `filter` and `forEach` all take a function and call it for each item.

---

**2. The caller chooses the behavior**

`applyTo` does not know what the change is. Each caller can give a different function, and `applyTo` stays the same.

```ts
function addTen(n: number): number {
  return n + 10;
}

console.log(applyTo(5, addTen));   // 15
```

This is the reason callbacks exist: one function holds the steps that stay the same, and the callback holds the part that changes.

---

**3. The receiver decides when, and how often**

The function that receives the callback decides when to call it, and how many times.

```ts
function applyTwice(value: number, change: (n: number) => number): number {
  return change(change(value));
}

console.log(applyTwice(5, double));   // 20
```

`double(5)` is `10`, then `double(10)` is `20`.

---

**4. `double` is not `double()`**

- `double` (no parentheses) is the function itself. Passing it hands it over.
- `double()` (with parentheses) **runs** the function right now and passes the result.

```ts
applyTo(5, double());
applyTo(5, 10);
```

Errors:

```
error TS2554: Expected 1 arguments, but got 0.
error TS2345: Argument of type 'number' is not assignable to parameter of type '(n: number) => number'.
```

The first one runs `double` with no argument. The second passes a plain number where a function is needed. TypeScript also checks the callback's shape: passing a function that returns a string where a number-returning one is required is an error too.

---

**5. Naming the callback type, and looping**

Use a type alias (Day 32) to keep signatures short. Callbacks are often called inside a loop.

```ts
type NumberChange = (n: number) => number;

function applyAll(numbers: number[], change: NumberChange): number[] {
  const result: number[] = [];
  for (const n of numbers) {
    result.push(change(n));
  }
  return result;
}

console.log(applyAll([1, 2, 3], double).join(", "));   // 2, 4, 6
```

This is a small version of `map`. The array method does the same: `[1, 2, 3].map(double)` gives the same result.

---

**6. Callbacks with more than one parameter**

 callback is not limited to accepting one parameter. Imagine converting `["tea", "milk"]` into `["1. tea", "2. milk"]`.

First, define the function responsible for formatting each item.

```ts
function numbered(
    item: string,
    position: number
): string {
    return position + ". " + item;
}
```

Now create a reusable function that loops through the items and passes both the item and its position to the callback.

```ts
function labelAll(
    items: string[],
    makeLabel: (item: string, position: number) => string
): string[] {
    const result: string[] = [];

    for (let i = 0; i < items.length; i++) {
        result.push(makeLabel(items[i], i + 1));
    }

    return result;
}

console.log(labelAll(["tea", "milk"], numbered).join(" | "));
// 1. tea | 2. milk
```

| Iteration | Callback execution | Result |
|---|---|---|
| 1 | `numbered("tea", 1)` | `"1. tea"` |
| 2 | `numbered("milk", 2)` | `"2. milk"` |

We use `i + 1` because array indexes start at `0`, but our labels should start at `1`.

**Important:** The callback's parameters must be compatible with the values supplied by the receiving function, in the correct order.

**Watch out:** the callback you pass must accept what the receiver gives it, in that order. Here `numbered` takes `(item, position)`, the same order as the callback type.

---
# 7. Day 32 vs Day 33

Both topics involve treating functions as values. The difference is how we use them.

```text
Day 32: Store a function       Day 33: Pass a function
{ name: "+", run: add }       applyTo(5, double)
          |                            |
    op.run(8, 2)                 change(value)
```

Yesterday, you executed a stored function using `op.run(a, b)`. Today, you execute a received function using `change(value)`. The underlying concept is the same.

## Quick revision

| Concept | Syntax |
|---|---|
| Function type alias | `type Change = (n: number) => number` |
| Callback parameter | `change: Change` |
| Passing a callback | `applyTo(5, double)` |
| Executing a callback | `change(value)` |
| Callback inside a loop | `result.push(change(n))` |
| Multiple parameters | `(item: string, position: number) => string` |

**Remember:** A callback is an ordinary function. What makes it a callback is that we pass it into another function to be executed.

---

