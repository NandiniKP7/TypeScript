# Day 42: `null`, `undefined` and `strictNullChecks` (Part 1)

**Project today:** Optional profile reader, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- The difference between `undefined` and `null`
- What `strictNullChecks` does, and why it saves you from crashes
- How to write "a string or null" and check it before use

Create `day42.ts` and run it with `npx tsx day42.ts`. To see compile errors, run `npx tsc --noEmit --strict day42.ts`.

---

**1. `undefined` means "no value here"**

`undefined` is a special value. It is the value a variable has when nothing was given to it.

```ts
let score: number | undefined;       // declared, never given a value
console.log(score);                  // undefined

const names = ["Ana", "Ben"];
console.log(names.find((n) => n === "Zed"));   // undefined (no match)
console.log(names[5]);               // undefined (past the end, day 5)
```

You have already met it: `scores[5]` on day 5, and `find` on day 22.

---

**2. `null` means "empty on purpose"**

`null` is also a special value. A programmer writes it to say "there is nothing here, and that is known".

```ts
let nickname: string | null = null;
console.log(nickname);   // null
```

A simple way to remember: `undefined` is usually given by the language ("never set"). `null` is usually written by you ("set to empty").

---

**3. They are different values**

```ts
console.log(null === undefined);      // false
console.log(typeof undefined);        // undefined
console.log(typeof null);             // object  (an old quirk, ignore it)
```

Use `===` as always (day 1). Do not use `==`. Check for the exact one you expect.

---

**4. What `strictNullChecks` does**

`strictNullChecks` is a compiler setting. When it is on, `null` and `undefined` are **not** allowed in a type like `string` or `number`. `--strict` turns it on, and it is on in all your files.

```ts
const city: string = null;   // ERROR
```

The compiler says: `Type 'null' is not assignable to type 'string'.`

With the setting off, this line would compile, and the crash would come later at run time. With it on, the compiler finds the problem for you.

---

**5. Allowing `null` or `undefined` on purpose**

Use `|`, which means "or". `string | null` is "a string, or null". This is called a **union type**. Day 49 teaches unions fully. For now, you only need this form.

```ts
let nickname: string | null = null;
nickname = "Annie";                  // fine
let age: number | undefined = undefined;
age = 30;                            // fine
```

---

**6. The compiler stops unsafe use**

If a value might be `null`, you cannot use it as if it were a string.

```ts
let nickname: string | null = null;
console.log(nickname.length);   // ERROR
```

The compiler says: `'nickname' is possibly 'null'.` Without this check, the program would crash with a `TypeError` at run time. For `undefined` the message is `'x' is possibly 'undefined'.`

---

**7. Guard first, then use**

A **guard** is an `if` that checks the value before you use it. Inside the `if`, TypeScript knows the value is safe. This is called **narrowing**: the type gets smaller.

```ts
function shout(text: string | null): string {
  if (text === null) {
    return "(nothing)";
  }
  return text.toUpperCase();   // here text is just string
}
console.log(shout("hello"));   // HELLO
console.log(shout(null));      // (nothing)
```

For `undefined`, check `text === undefined`. To allow both, check both (`text === null || text === undefined`).

---

**8. Truthy checks are shorter, but careful**

`if (text)` also stops `null` and `undefined` (day 4: truthy and falsy). But it also stops `""` and `0`.

```ts
function label(count: number | undefined): string {
  if (count) {
    return `count ${count}`;
  }
  return "no count";
}
console.log(label(5));          // count 5
console.log(label(undefined));  // no count
console.log(label(0));          // no count   (probably not what you wanted)
```

**Watch out:** if `0` or `""` are real values for you, check `=== undefined` or `=== null` instead.

---

**Recap**
- `undefined` means "no value here" (never set, not found). `null` means "empty on purpose".
- With `strictNullChecks` (part of `--strict`), `string` does not accept `null` or `undefined`.
- Write `string | null` or `number | undefined` to allow them.
- Guard with `if (x === null)` or `=== undefined` before using the value. Inside the guard, the type is narrowed.
- A plain `if (x)` check also removes `0` and `""`.

**Next:** open `exercises.md` for today's project and challenges.
