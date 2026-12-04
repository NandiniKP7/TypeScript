# Day 41: Type Inference

**Project today:** Typed settings object (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- How TypeScript works out a type by itself (inference)
- When to write a type yourself and when to leave it out
- Why `const` and `let` get different types for the same value

Create `day41.ts` and run it with `npx tsx day41.ts`. To see compile errors, run `npx tsc --noEmit --strict day41.ts`.

---

**1. TypeScript can guess the type**

So far you wrote the type every time: `let age: number = 30`. You can leave it out. TypeScript looks at the value on the right and **infers** the type, which means it works it out by itself.

```ts
let age = 30;          // TypeScript infers: number
let user = "Ana";      // TypeScript infers: string
let active = true;     // TypeScript infers: boolean
console.log(age, user, active);   // 30 Ana true
```

The checking is just as strict as before. The type is only written by TypeScript instead of by you.

---

**2. An inferred type is still a type**

After inference, the variable cannot hold a different kind of value.

```ts
let age = 30;
age = "thirty";   // ERROR
```

The compiler says: `Type 'string' is not assignable to type 'number'.`

---

**3. How to see an inferred type**

In an editor, hover over the variable name and the type appears. In the terminal, you can force an error on purpose. Assign the value to a type that cannot match, and read the error.

```ts
const nums = [1, 2, 3];
const check: string = nums;   // ERROR
```

The compiler says: `Type 'number[]' is not assignable to type 'string'.` So `nums` was inferred as `number[]`.

Delete a line like this once you have read the error.

---

**4. Explicit or inferred?**

An **explicit** type is one you write. An **inferred** type is one TypeScript works out.

```ts
const price: number = 9.99;   // explicit
const tax = 0.2;              // inferred: number
console.log(price * (1 + tax));   // 11.988
```

A good rule: if you give the variable a value on the same line, leave the type out. The value already tells TypeScript everything.

---

**5. When you must write the type**

Inference needs a value to look at. Write the type yourself when there is no value yet.

```ts
let total: number;   // no value yet, so the type is needed
total = 5;
console.log(total);  // 5

const names: string[] = [];   // an empty list gives no hint about its items
names.push("Ana");
console.log(names);  // [ 'Ana' ]
```

Function parameters also need types, because the compiler cannot guess what callers will pass.

---

**6. `const` keeps the exact value as the type**

A `const` can never change. So TypeScript uses the exact value as the type. This is called a **literal type**.

```ts
const theme = "dark";   // type is "dark", not just string
const size = 14;        // type is 14, not just number
```

Prove it with a wrong assignment:

```ts
const theme = "dark";
const wrong: "light" = theme;   // ERROR
```

The compiler says: `Type '"dark"' is not assignable to type '"light"'.` Here `"light"` is a type that means "only the exact text light". You will use this a lot later.

---

**7. `let` widens to the general type**

A `let` can change. So TypeScript picks the general type, so the value can change to another value of the same kind. This is called **widening**.

```ts
let mode = "dark";            // type is string
mode = "light";               // fine
const wrong: "light" = mode;  // ERROR
```

The compiler says: `Type 'string' is not assignable to type '"light"'.` The variable only knows "some string", not which one.

---

**8. Objects: each property gets a general type**

Properties of an object can change, so they are widened like `let`.

```ts
const settings = { theme: "dark", fontSize: 14, notifications: true };
settings.fontSize = 16;     // fine: number
settings.theme = "light";   // fine: string
settings.fontSize = "big";  // ERROR
settings.color = "red";     // ERROR
```

The two errors are `Type 'string' is not assignable to type 'number'.` and `Property 'color' does not exist on type '{ theme: string; fontSize: number; notifications: boolean; }'.` The second message shows the whole inferred type of the object.

**Watch out:** inference reads the first value. `let count = 0` is a `number` forever. If you wanted it to also hold `"none"`, you must say so yourself (later days).

---

**Recap**
- TypeScript infers a type from the value you give. The checking is the same as an explicit type.
- Leave the type out when you give a value on the same line. Write it when there is no value (`let total: number;`, `const names: string[] = [];`) and for function parameters.
- `const` gives a literal type (`"dark"`). `let` and object properties widen (`string`).
- Hover in the editor, or force an error on purpose, to see an inferred type.

**Next:** open `exercises.md` for today's project and challenges.
