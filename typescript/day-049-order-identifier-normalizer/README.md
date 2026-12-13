# Day 49: Union Types

**Project today:** Order identifier normalizer (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Union types: a value that can be one of several types
- Using unions in variables, parameters, return types and arrays
- What you can and cannot do with a union value
- Unions of objects

Create `day49.ts` and run it with `npx tsx day49.ts`. To see compile errors, run `npx tsc --noEmit --strict day49.ts`.

---

**1. A union is "this type or that type"**

On day 42 you wrote `string | null`. That was a **union type**: a type made of several types joined with `|`, read as "or". Any of the listed types is allowed.

```ts
let id: string | number = 1042;
console.log(id);   // 1042
id = "A-77";       // also allowed
console.log(id);   // A-77
```

Other kinds of value are still refused:

```ts
let id: string | number = 1042;
id = true;   // ERROR
```

The compiler says: `Type 'boolean' is not assignable to type 'string | number'.`

---

**2. You can only use what every member has**

A union value could be a `string` or a `number`. So the compiler allows only what is safe for both.

```ts
function show(id: string | number): string {
  return id.toUpperCase();   // ERROR
}
```

The compiler says: `Property 'toUpperCase' does not exist on type 'string | number'.` It adds `Property 'toUpperCase' does not exist on type 'number'.` as the reason. Numbers have no `toUpperCase`.

Things both have are allowed, for example `toString()`:

```ts
function show(id: string | number): string {
  return id.toString();
}
console.log(show(5));      // 5
console.log(show("A-7"));  // A-7
```

---

**3. Narrow with `typeof` to use the specific type**

You learned narrowing on days 42 to 46. It works on unions the same way. Inside the check, the type is one member of the union.

```ts
function show(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();   // here id is string
  }
  return `#${id}`;             // here id is number
}
console.log(show("a-7"));   // A-7
console.log(show(42));      // #42
```

After the `if` returns, the compiler knows only `number` is left.

---

**4. Unions in parameters and return types**

A function can take a union and can also return one. The caller then has to narrow the result.

```ts
function parseId(text: string): string | number {
  const n = Number(text);
  if (Number.isFinite(n)) {
    return n;
  }
  return text;
}
const a = parseId("42");
const b = parseId("A-7");
console.log(a, typeof a);   // 42 number
console.log(b, typeof b);   // A-7 string
```

Prefer a single clear return type when you can. Use a union return only when the function really gives different kinds of value.

---

**5. Arrays of unions: use parentheses**

```ts
const ids: (string | number)[] = [1, "A-2", 3];
console.log(ids.length);   // 3
```

Watch out for the parentheses. `string | number[]` means "a string, or a list of numbers". `(string | number)[]` means "a list whose items are strings or numbers".

When you loop, each item is the union, and each needs narrowing:

```ts
const ids: (string | number)[] = [1, "A-2", 3];
let numbers = 0;
for (const id of ids) {
  if (typeof id === "number") {
    numbers++;
  }
}
console.log(numbers);   // 2
```

---

**6. Unions of fixed words**

A union can list exact values. This is how you limit a variable to a few allowed texts. (Day 41: `const` gives a literal type.)

```ts
let level: "low" | "high" = "low";
level = "high";   // fine
level = "medium"; // ERROR
```

The compiler says: `Type '"medium"' is not assignable to type '"high" | "low"'.` (The compiler may list the words in a different order than you wrote them.) This will be very useful in a few days.

---

**7. Unions of objects**

Each member of a union can be an object type. You can read only the properties that **all** members have.

```ts
type EmailContact = { channel: string; address: string };
type PhoneContact = { channel: string; phone: string };

function describe(c: EmailContact | PhoneContact): string {
  if ("address" in c) {
    return `${c.channel}: ${c.address}`;   // here c is EmailContact
  }
  return `${c.channel}: ${c.phone}`;       // here c is PhoneContact
}
console.log(describe({ channel: "email", address: "ana@x.com" }));   // email: ana@x.com
console.log(describe({ channel: "sms", phone: "555-0101" }));        // sms: 555-0101
```

`c.channel` is allowed anywhere, because both types have it. `c.address` needs the `"address" in c` check first. The next days teach this checking in depth.

---

**Recap**
- `A | B` means "A or B". You can write it for variables, parameters, return types and array items.
- With a union you can only use what all members share, until you narrow.
- Narrow with `typeof` (or `in` for objects), then use the specific type.
- `(string | number)[]` is a list of mixed items. `string | number[]` is something else.
- A union can list exact texts such as `"low" | "high"`.

**Next:** open `exercises.md` for today's project and challenges.

