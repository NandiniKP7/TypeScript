# Day 55: Custom Type Guards (Part 3): Nested Data, Lists and Reasons

**Project today:** External user validator, part 3 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Guards that call other guards (nested objects, fixed words, optional properties)
- A guard for a whole list
- Collecting the reasons a value is invalid
- Reading JSON text safely

Create `day55.ts` and run it with `npx tsx day55.ts`. To see compile errors, run `npx tsc --noEmit --strict day55.ts`.

The examples below use `isObject` and `isNonEmptyString` from days 53 and 54. Keep them in your file.

---

**1. Nested objects: one guard per level**

When an object contains another object, write a guard for the inner shape and call it from the outer guard.

```ts
type Address = { city: string };
type User = { name: string; address: Address };

function isAddress(value: unknown): value is Address {
  return isObject(value) && "city" in value && isNonEmptyString(value.city);
}

function isUser(value: unknown): value is User {
  return isObject(value) && "name" in value && isNonEmptyString(value.name) &&
    "address" in value && isAddress(value.address);
}

const input: unknown = { name: "Ana", address: { city: "Oslo" } };
if (isUser(input)) {
  console.log(input.address.city);   // Oslo
}
console.log(isUser({ name: "Ben", address: {} }));   // false
console.log(isUser({ name: "Ben" }));                // false
```

Each guard has one job, and each can be tested alone.

---

**2. Optional properties**

An optional property (day 43) may be missing. It is valid when missing, and must have the right type when present.

```ts
type Contact = { name: string; phone?: string };

function isContact(value: unknown): value is Contact {
  if (!isObject(value)) return false;
  if (!("name" in value) || !isNonEmptyString(value.name)) return false;
  if ("phone" in value && typeof value.phone !== "string") return false;
  return true;
}

console.log(isContact({ name: "Ana" }));                  // true
console.log(isContact({ name: "Ana", phone: "555" }));    // true
console.log(isContact({ name: "Ana", phone: 555 }));      // false
```

This style, with one `if` per rule and an early `return false`, is easier to read than a long `&&` chain.

---

**3. A guard for a list**

`Array.isArray` tells you it is a list. `every` checks each item with another guard (day 46).

```ts
function isContactList(value: unknown): value is Contact[] {
  return Array.isArray(value) && value.every(isContact);
}

console.log(isContactList([{ name: "Ana" }, { name: "Ben" }]));   // true
console.log(isContactList([{ name: "Ana" }, 5]));                 // false
console.log(isContactList({ name: "Ana" }));                      // false

const data: unknown = [{ name: "Ana" }];
if (isContactList(data)) {
  console.log(data.length, data[0].name);   // 1 Ana
}
```

---

**4. A guard for fixed words**

A guard can return a union of exact words (day 53). Use it for properties that only allow certain texts.

```ts
type Role = "admin" | "member";

function isRole(value: unknown): value is Role {
  return value === "admin" || value === "member";
}

type Account = { name: string; role: Role };

function isAccount(value: unknown): value is Account {
  return isObject(value) && "name" in value && isNonEmptyString(value.name) &&
    "role" in value && isRole(value.role);
}

console.log(isAccount({ name: "Ana", role: "admin" }));   // true
console.log(isAccount({ name: "Ana", role: "owner" }));   // false
```

---

**5. Collect the reasons**

A guard answers `true` or `false`. For a report, you also want to know **why**. Write a checking function that returns a list of problems. An empty list means valid.

```ts
function checkAccount(value: unknown): string[] {
  if (!isObject(value)) return ["not an object"];
  const problems: string[] = [];
  if (!("name" in value) || !isNonEmptyString(value.name)) problems.push("name must be non-empty text");
  if (!("age" in value) || typeof value.age !== "number") problems.push("age must be a number");
  return problems;
}

console.log(checkAccount({ name: "", age: "x" }));
// [ 'name must be non-empty text', 'age must be a number' ]
console.log(checkAccount({ name: "Ana", age: 5 }));   // []
console.log(checkAccount(null));                      // [ 'not an object' ]
```

The guard can then reuse it, so the rules live in one place:

```ts
type Account = { name: string; age: number };

function isAccount(value: unknown): value is Account {
  return checkAccount(value).length === 0;
}
```

The compiler trusts the guard, so `checkAccount` must check everything that `Account` promises.

---

**6. Reading JSON text**

Data often arrives as text in a format called **JSON**, for example `'{"name":"Ana","age":31}'`. `JSON.parse(text)` turns the text into a value. Its result type is `any` (day 44), so store it in an `unknown` variable at once and check it with a guard. If the text is not valid JSON, `JSON.parse` throws an error, so use `try` / `catch` (day 47).

```ts
const good: unknown = JSON.parse('{"name":"Ana","age":31}');
console.log(good);                   // { name: 'Ana', age: 31 }
console.log(JSON.parse("[1,2]"));    // [ 1, 2 ]
console.log(JSON.parse("null"));     // null

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    return undefined;
  }
}
console.log(parseJson('{"a":1}'));   // { a: 1 }
console.log(parseJson("oops"));      // undefined
```

`JSON.parse("oops")` throws `SyntaxError`, and `parseJson` turns that into `undefined`.

---

**Recap**
- A guard can call other guards: one per level of nesting, one per list item type, one per fixed-word type.
- Optional property: missing is fine, present must be correct.
- List guard: `Array.isArray(value) && value.every(guard)`.
- A checking function returning a list of problems explains why a value is invalid.
- `JSON.parse` returns `any`. Put it in `unknown`, wrap it in `try` / `catch`, then guard it.

**Next:** open `exercises.md` for today's project and challenges.
