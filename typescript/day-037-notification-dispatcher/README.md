# Day 37: Arrow Functions and `void`

**Project today:** Notification Dispatcher (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Standalone arrow functions stored in a `const`
- The `void` return type for functions that return nothing
- Callback types that return `void`
- A review of callbacks

Create `day37.ts` and run it with `npx tsx day37.ts`.

---

**1. Standalone arrow functions**

You have used arrows as inline callbacks. An arrow function can also be stored in a `const` and called by that name. You write its parameter types and return type as usual.

```ts
const add = (a: number, b: number): number => a + b;

const greet = (name: string): string => {
  return "Hello, " + name;
};

console.log(add(2, 3), greet("Ana"));   // 5 Hello, Ana
```

- Short body (`=> a + b`): the value is returned automatically.
- Block body (`=> { ... }`): you write `return` yourself.

---

**2. One difference from `function`**

A `function name() {}` declaration can be called **above** the place where it is written. A `const` arrow function exists only **after** its line has run.

```ts
console.log(double(4));
const double = (n: number): number => n * 2;
```

```
error TS2448: Block-scoped variable 'double' used before its declaration.
```

At run time this crashes with `ReferenceError: Cannot access 'double' before initialization`. Define arrow functions **before** you use them.

---

**3. `void`: a function that returns nothing**

Many functions do something (print, update a counter) and give nothing back. Their return type is **`void`**, which means "no useful value is returned".

```ts
function printLine(text: string): void {
  console.log("-- " + text);
}

const printBox = (text: string): void => {
  console.log("[" + text + "]");
};

printLine("hi");   // -- hi
printBox("hi");    // [hi]
```

Writing `: void` tells the reader, and the compiler, that nobody should use the result of this function. If a `void` function tries to return a value, TypeScript stops it:

```ts
function oops(text: string): void {
  return "done: " + text;
}
```

```
error TS2322: Type 'string' is not assignable to type 'void'.
```

**Watch out:** do not write `const x = printLine("hi")` and then use `x`. A `void` function gives back `undefined`. Use `return` with a real type when you want an answer (Day 29).

---

**4. Callback types that return `void`**

A callback that only does something, without giving an answer, has a `void` type. Name it with `type`, as on Day 32.

```ts
type Handler = (message: string) => void;

const shoutHandler: Handler = (message) => {
  console.log(message.toUpperCase());
};

shoutHandler("ready");   // READY
```

TypeScript still checks the parameters. A handler written as `(message: number) => { }` is an error, because a `Handler` receives a string.

---

**5. Callback review: a list of handlers**

Put several handlers in an array and call each one. The function that does the calling returns nothing, so it is `void` too.

```ts
function runAll(message: string, handlers: Handler[]): void {
  for (const handler of handlers) {
    handler(message);
  }
}

runAll("go", [shoutHandler, (m) => console.log("got " + m)]);
// GO
// got go
```

The second handler is an inline arrow (Day 34). `forEach` works the same way: it takes a callback and returns nothing.

```ts
const names = ["Ana", "Ben"];
names.forEach((n) => console.log(n));   // Ana, then Ben
```

---

**Recap**

- `const f = (a: number): number => a * 2;` stores an arrow function.
- Define an arrow function before you call it.
- `void` means the function returns nothing useful.
- A `void` function cannot return a value.
- `type Handler = (message: string) => void` types a callback that only does something.

**Next:** open `exercises.md` for today's project and challenges.
