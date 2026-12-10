# Day 46: `unknown` (Part 2): Arrays and Objects

**Project today:** Safe input inspector, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Checking an array with `Array.isArray()`, and checking its items
- Checking that a value is a real object, not `null`
- Checking that required properties exist and have the right type

Create `day46.ts` and run it with `npx tsx day46.ts`. To see compile errors, run `npx tsc --noEmit --strict day46.ts`.

---

**1. `typeof` cannot recognise an array**

```ts
console.log(typeof [1, 2]);   // object
console.log(typeof {});       // object
console.log(typeof null);     // object
```

Arrays, objects and `null` all say `"object"`. So you need better checks.

---

**2. `Array.isArray()` recognises an array**

`Array.isArray(value)` is `true` only for arrays. TypeScript narrows the value inside the `if`.

```ts
function count(input: unknown): number {
  if (Array.isArray(input)) {
    return input.length;
  }
  return 0;
}
console.log(count([4, 5, 6]));   // 3
console.log(count("abc"));       // 0
```

---

**3. Watch out: the items are not checked**

After `Array.isArray`, TypeScript knows it is an array, but the items are typed `any`. That brings back all the danger from day 44. The fix is to say what you know: the items are `unknown`.

```ts
function firstOf(input: unknown): unknown {
  if (Array.isArray(input)) {
    const items: unknown[] = input;   // now every item must be checked
    return items[0];
  }
  return undefined;
}
console.log(firstOf(["a", "b"]));   // a
```

---

**4. Check every item with `every`**

`every` (day 22) returns `true` only if the check passes for all items. Use it to prove what the items are.

```ts
function allNumbers(input: unknown): boolean {
  if (!Array.isArray(input)) {
    return false;
  }
  const items: unknown[] = input;
  return items.every((item) => typeof item === "number" && Number.isFinite(item));
}
console.log(allNumbers([1, 2, 3]));     // true
console.log(allNumbers([1, "2", 3]));   // false
console.log(allNumbers([]));            // true   (an empty list has no bad item)
console.log(allNumbers("1,2,3"));       // false
```

You can also loop with `for...of` and check each item, as in the last two days.

---

**5. A real object check**

An object check needs two parts, because `typeof null` is `"object"`:

```ts
function isObject(input: unknown): boolean {
  return typeof input === "object" && input !== null;
}
console.log(isObject({ a: 1 }));   // true
console.log(isObject(null));       // false
console.log(isObject("text"));     // false
console.log(isObject([1]));        // true   (an array is also an object)
```

Inside an `if` with both checks, the type is `object`. You still cannot read properties from `object`.

---

**6. Check a property with `in`**

`"name" in value` is `true` when the object has a property called `name`. Inside the `if`, the compiler allows `value.name`, but its type is `unknown`.

```ts
const input: unknown = { name: "Ana" };
if (typeof input === "object" && input !== null && "name" in input) {
  console.log(input.name);   // Ana   (type: unknown)
}
```

---

**7. Check the type of the property too**

`in` only proves the property exists. Add `typeof` to prove its type.

```ts
function nameOf(input: unknown): string {
  if (typeof input === "object" && input !== null && "name" in input) {
    if (typeof input.name === "string") {
      return input.name;   // now a string
    }
  }
  return "no valid name";
}
console.log(nameOf({ name: "Ana" }));   // Ana
console.log(nameOf({ name: 5 }));       // no valid name
console.log(nameOf({}));                // no valid name
console.log(nameOf(null));              // no valid name
```

The order matters: first "is it an object", then "does it have the property", then "is the property the right type".

---

**Recap**
- `Array.isArray(x)` recognises arrays. Put the result in `unknown[]` so the items stay checked.
- `items.every(...)` proves all items are valid.
- A real object check is `typeof x === "object" && x !== null`.
- `"prop" in x` proves a property exists. `typeof x.prop` proves its type.
- Check in this order: object, property exists, property type.

**Next:** open `exercises.md` for today's project and challenges.
