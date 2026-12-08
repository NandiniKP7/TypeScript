# Day 43: Optional Values and Safe Access (Part 2)

**Project today:** Optional profile reader, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Optional properties with `?`
- Safe access with `?.`
- Default values with `??`

Create `day43.ts` and run it with `npx tsx day43.ts`.

---

**1. An optional property may be missing**

Put `?` after a property name to say "this property might not be there". You used `?` for optional parameters on day 31. It is the same idea.

```ts
type Profile = { name: string; age?: number };

const ana: Profile = { name: "Ana", age: 30 };
const ben: Profile = { name: "Ben" };    // no age: allowed
console.log(ana.age);   // 30
console.log(ben.age);   // undefined
```

A missing optional property reads as `undefined`.

---

**2. The type of an optional property includes `undefined`**

`age?: number` means the type of `age` is `number | undefined`. So the compiler makes you handle the missing case (day 42).

```ts
type Profile = { name: string; age?: number };
const ben: Profile = { name: "Ben" };
console.log(ben.age + 1);   // ERROR
```

The compiler says: `'ben.age' is possibly 'undefined'.`

---

**3. Guard it with an `if`**

```ts
type Profile = { name: string; age?: number };
const ben: Profile = { name: "Ben" };

if (ben.age !== undefined) {
  console.log(ben.age + 1);
} else {
  console.log("age unknown");   // age unknown
}
```

Inside the first block, `ben.age` is a plain `number`.

---

**4. Optional chaining: `?.`**

When a property can be missing, a second step can crash. `address.city` fails if `address` is `undefined`. Write `?.` instead of `.`. If the value on the left is `null` or `undefined`, the whole expression stops and gives `undefined`. No crash.

```ts
type Profile = { name: string; address?: { city: string } };
const ana: Profile = { name: "Ana", address: { city: "Paris" } };
const ben: Profile = { name: "Ben" };

console.log(ana.address?.city);   // Paris
console.log(ben.address?.city);   // undefined
```

Without `?.`, `ben.address.city` is a compile error (`'ben.address' is possibly 'undefined'`) and would crash at run time.

The result type of `ben.address?.city` is `string | undefined`. The `undefined` is still there, so you must still deal with it.

---

**5. Default values with `??`**

`??` is the **nullish coalescing** operator. Its meaning: "use the left value, but if it is `null` or `undefined`, use the right value."

```ts
type Profile = { name: string; address?: { city: string } };
const ben: Profile = { name: "Ben" };

const city = ben.address?.city ?? "unknown";
console.log(city);   // unknown
```

Now `city` is a plain `string`, because the default replaced the `undefined`.

---

**6. `??` is not the same as `||`**

`||` replaces every falsy value (day 4): `0`, `""` and `false` too. `??` replaces only `null` and `undefined`.

```ts
const volume: number | undefined = 0;
console.log(volume || 50);   // 50   (0 is falsy, so it was replaced)
console.log(volume ?? 50);   // 0    (0 is a real value, so it is kept)
```

Use `??` for defaults when `0` or `""` are valid values.

---

**7. Optional parameters work the same way**

```ts
function greet(name: string, title?: string): string {
  return `Hello ${title ?? "friend"} ${name}`;
}
console.log(greet("Ana"));          // Hello friend Ana
console.log(greet("Ana", "Dr."));   // Hello Dr. Ana
```

---

**8. Do not silence the compiler with `!`**

An exclamation mark after a value, like `ben.age!`, tells the compiler "trust me, this is not undefined". The compiler stops checking. If you are wrong, the program fails at run time. Prefer a guard, `?.` or `??`.

---

**Recap**
- `age?: number` means the property may be missing, and its type is `number | undefined`.
- Guard with `!== undefined`, or use `?.` to stop safely, or `??` to give a default.
- `a?.b` gives `undefined` instead of crashing when `a` is missing.
- `??` replaces only `null` and `undefined`. `||` replaces all falsy values.
- Avoid `!`, which switches the check off.

**Next:** open `exercises.md` for today's project and challenges.
