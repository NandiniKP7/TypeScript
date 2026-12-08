# Day 44: `any` Cleanup

**Project today:** Legacy data cleanup (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- What `any` is, and what it switches off
- How to spot an `any` that should not be there
- How to replace `any` with a precise type

Create `day44.ts` and run it with `npx tsx day44.ts`. To see compile errors, run `npx tsc --noEmit --strict day44.ts`.

---

**1. `any` means "no checking"**

`any` is a type that accepts every value, and lets you do everything with it. The compiler stops checking that variable.

```ts
let value: any = 5;
value = "now text";    // fine
value = [1, 2, 3];     // fine
value = true;          // fine
console.log(value);    // true
```

A normal type like `number` would refuse the second line.

---

**2. `any` hides real bugs**

You can call anything on an `any` value, even things that do not exist. The compiler says nothing. The program crashes later.

```ts
let value: any = "hello";
console.log(value.toFixed(2));   // compiles, but crashes
```

Prints the run-time error: `TypeError: value.toFixed is not a function`. `toFixed` is for numbers, and `value` holds text. With `let value: string`, the compiler would have stopped you before you ran the program.

---

**3. `any` spreads**

Anything you read from an `any` value is also `any`. And an `any` can go into any typed variable without a check.

```ts
const data: any = { count: 5 };
const wrong: string = data.count;   // compiles, but count is a number
console.log(wrong.toUpperCase());   // crashes
```

One `any` can quietly remove checking from many lines after it.

---

**4. Where unwanted `any` comes from**

- You wrote `: any` to make an error go away.
- A function parameter has no type. In strict mode this is an error, so you notice it:

```ts
function double(n) {   // ERROR
  return n * 2;
}
```

The compiler says: `Parameter 'n' implicitly has an 'any' type.` **Implicitly** means "not written, but it happened anyway". Give `n` a type: `n: number`.

---

**5. Why `any[]` is risky**

`any[]` is "a list of anything". Each item is `any`, so a typo in a property name is not caught.

```ts
const items: any[] = [{ price: 5 }, { price: 8 }];
const prices = items.map((item) => item.pirce);   // typo, compiles
console.log(prices);   // [ undefined, undefined ]
```

The typo returns `undefined` for every item, and no error appears. Later, totals become `NaN`.

---

**6. Replace `any` with a precise type**

Ask: "what values really arrive here?" Then write that type.

```ts
type Item = { price: number };
const items: Item[] = [{ price: 5 }, { price: 8 }];
const prices = items.map((item) => item.pirce);   // ERROR
```

Now the compiler says: `Property 'pirce' does not exist on type 'Item'. Did you mean 'price'?` Fix the typo and `prices` is `number[]`.

---

**7. Spotting an unnecessary `any`**

Read each `any` and ask one question: could TypeScript work this out, or can I write it?

```ts
let count: any = 0;          // not needed: write  let count = 0;
const label: any = "Total";  // not needed: write  const label = "Total";
function add(a: any, b: any): any {      // write  (a: number, b: number): number
  return a + b;
}
console.log(add(2, 3));   // 5
```

Steps for a cleanup: (1) find every `any`, (2) decide the real type, (3) write it, (4) read the new compiler errors. New errors after a cleanup are good news: they are bugs you can now see.

**Watch out:** if you truly do not know the type of a value, `any` is not the answer. Days 45 and 46 teach `unknown`, the safe choice.

---

**Recap**
- `any` turns off type checking for a value, and the result of using it is also `any`.
- Typos and wrong calls on `any` crash at run time, not at compile time.
- A missing parameter type is an implicit `any`, and strict mode reports it.
- `any[]` is risky: every item is unchecked.
- To clean up: find the `any`, decide the real type, write it, then fix the new errors.

**Next:** open `exercises.md` for today's project and challenges.
