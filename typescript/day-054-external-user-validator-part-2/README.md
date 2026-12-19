# Day 54: Custom Type Guards (Part 2): Object Guards

**Project today:** External user validator, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- A reusable guard for "a real object, not `null`"
- Guards that check required properties and their types
- A guard for a whole object type such as `User`

Create `day54.ts` and run it with `npx tsx day54.ts`. To see compile errors, run `npx tsc --noEmit --strict day54.ts`.

---

**1. A guard for "a real object"**

On day 46 you wrote `typeof input === "object" && input !== null` many times. Put it in a guard once.

```ts
function isObject(value: unknown): value is object {
  return typeof value === "object" && value !== null;
}

console.log(isObject({ a: 1 }));   // true
console.log(isObject(null));       // false
console.log(isObject([1]));        // true   (an array is also an object)
```

Inside an `if (isObject(input))`, the type of `input` is `object`. You cannot read named properties from `object` yet. The next concepts add that.

---

**2. A guard for one required property**

The type after `is` can be an object type written inline. Check the steps in order: is it an object, does the property exist, is the property the right type.

```ts
function hasName(value: unknown): value is { name: string } {
  return isObject(value) && "name" in value && typeof value.name === "string";
}

const input: unknown = { name: "Ana" };
if (hasName(input)) {
  console.log(input.name.toUpperCase());   // ANA
}
console.log(hasName({ name: 5 }));   // false
console.log(hasName({}));            // false
console.log(hasName(null));          // false
```

`&&` stops at the first `false`, so `"name" in value` only runs when `value` is already an object.

---

**3. A guard for a whole object type**

Name the shape with `type`, then check every required property.

```ts
type User = { name: string; age: number };

function isUser(value: unknown): value is User {
  return (
    isObject(value) &&
    "name" in value && typeof value.name === "string" &&
    "age" in value && typeof value.age === "number"
  );
}

const input: unknown = { name: "Ana", age: 31 };
if (isUser(input)) {
  console.log(`${input.name} is ${input.age}`);   // Ana is 31
}
console.log(isUser({ name: "Ben" }));   // false  (no age)
```

After the check, `input.name` is a `string` and `input.age` is a `number`.

---

**4. Extra properties are allowed**

The guard asks "are the required properties there and correct?" It does not ask "is anything else there?".

```ts
console.log(isUser({ name: "Ana", age: 31, admin: true }));   // true
```

If you need to reject extra properties, you must check for them yourself. Most of the time, ignoring them is what you want.

---

**5. Use `filter` to keep only valid objects**

```ts
const list: unknown[] = [{ name: "Ana", age: 31 }, { name: "Ben" }, null, { name: "Cy", age: 20 }];
const users: User[] = list.filter(isUser);
console.log(users.map((u) => u.name).join(", "));   // Ana, Cy
```

`users` is a real `User[]`. Every item has been checked.

---

**6. Reuse the primitive guards for stricter rules**

The guards from day 53 can be used inside an object guard. A property can be required to be more than "a string" or "a number".

```ts
function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isUser(value: unknown): value is User {
  return (
    isObject(value) &&
    "name" in value && isNonEmptyString(value.name) &&
    "age" in value && isFiniteNumber(value.age) &&
    Number.isInteger(value.age) && value.age >= 0
  );
}

console.log(isUser({ name: " ", age: 5 }));     // false
console.log(isUser({ name: "Ana", age: 2.5 })); // false
console.log(isUser({ name: "Ana", age: 5 }));   // true
```

---

**7. Watch out: an incomplete guard**

The compiler trusts the predicate. If the body checks fewer things than the type promises, the compiler cannot tell.

```ts
function isBadUser(value: unknown): value is User {
  return typeof value === "object" && value !== null && "name" in value;   // age is not checked
}

const x: unknown = { name: "Ana" };
if (isBadUser(x)) {
  console.log(x.age.toFixed(1));   // compiles, then crashes
}
```

Prints the run-time error: `TypeError: Cannot read properties of undefined (reading 'toFixed')`. Rule: for every property in the type, the guard needs one check.

---

**Recap**
- `isObject` (`typeof` plus `!== null`) is the first step of every object guard.
- A guard checks, in order: it is an object, the property exists (`in`), the property has the right type.
- `value is User` tells the compiler that all properties are safe to read.
- Extra properties pass the guard.
- One check per property in the type, or the guard lies.

**Next:** open `exercises.md` for today's project and challenges.
