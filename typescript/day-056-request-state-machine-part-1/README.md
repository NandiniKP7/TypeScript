# Day 56: Discriminated Unions (Part 1): The Common Property

**Project today:** Request state machine, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- What a discriminated union is, and what the discriminant property is
- Narrowing with `===` on the discriminant
- Why the discriminant must have literal types

Create `day56.ts` and run it with `npx tsx day56.ts`. To see compile errors, run `npx tsc --noEmit --strict day56.ts`.

---

**1. The problem: object unions that need `in`**

On days 49 and 51 you narrowed a union of objects with `"address" in c`. It works, but you must remember which property belongs to which member. A clearer design gives every member one shared property that says which member it is.

---

**2. The discriminant property**

A **discriminated union** is a union of object types where every member has the same property, and that property has a different **literal type** in each member. The shared property is called the **discriminant**. A literal type is one exact value, such as `"circle"`.

```ts
type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Shape = Circle | Square;
```

Here `kind` is the discriminant. A `Circle` always has `kind: "circle"`. A `Square` always has `kind: "square"`.

---

**3. Narrow with `===`**

Compare the discriminant with one of its values. The compiler then knows exactly which member you have.

```ts
function area(shape: Shape): number {
  if (shape.kind === "circle") {
    return shape.radius * shape.radius * 3;   // shape is Circle here
  }
  return shape.side * shape.side;             // shape is Square here
}
console.log(area({ kind: "circle", radius: 2 }));   // 12
console.log(area({ kind: "square", side: 3 }));      // 9
```

(The circle area uses 3 instead of pi, to keep the numbers whole.) This is the equality narrowing from day 51, applied to a property.

---

**4. Before the check, only the shared property is available**

`shape.kind` can be read anywhere, because every member has it. `shape.radius` cannot, because only `Circle` has it.

```ts
function label(shape: Shape): string {
  return shape.kind;   // allowed
}

function bad(shape: Shape): number {
  return shape.radius;   // ERROR
}
```

The compiler says: `Property 'radius' does not exist on type 'Shape'. Property 'radius' does not exist on type 'Square'.`

---

**5. Three or more members**

Use `else if` for each member. The last `else` (or the code after the last `if`) is the one remaining member.

```ts
type Light =
  | { color: "red"; seconds: number }
  | { color: "green"; seconds: number }
  | { color: "flashing" };

function describe(light: Light): string {
  if (light.color === "flashing") {
    return "flashing";
  }
  return `${light.color} for ${light.seconds}s`;   // red or green: both have seconds
}
console.log(describe({ color: "red", seconds: 30 }));   // red for 30s
console.log(describe({ color: "flashing" }));           // flashing
```

After `flashing` is ruled out, both remaining members have `seconds`, so it can be read.

---

**6. The compiler checks the values you write**

An object must match exactly one member. A wrong value or a wrong combination is an error.

```ts
const a: Shape = { kind: "circle", side: 4 };       // ERROR
const b: Shape = { kind: "triangle", side: 4 };     // ERROR
```

The compiler says, for the first: `Object literal may only specify known properties, and 'side' does not exist in type 'Circle'.` For the second: `Type '"triangle"' is not assignable to type '"circle" | "square"'.`

Comparing with a word that is not a member is an error too:

```ts
if (shape.kind === "triangle") {}   // ERROR
```

The compiler says: `This comparison appears to be unintentional because the types '"circle" | "square"' and '"triangle"' have no overlap.` This catches typing mistakes in the word.

---

**7. The discriminant must be a literal type**

If the shared property is a plain `string`, the compiler cannot tell the members apart.

```ts
type Loose = { kind: string; radius: number } | { kind: string; side: number };

function g(shape: Loose) {
  if (shape.kind === "circle") {
    return shape.radius;   // ERROR
  }
}
```

The compiler says: `Property 'radius' does not exist on type 'Loose'.` Write `kind: "circle"`, not `kind: string`.

The discriminant can have any name (`kind`, `type`, `status`), and the literal can also be `true` and `false`.

```ts
type Result = { ok: true; value: number } | { ok: false; error: string };

function show(r: Result): string {
  if (r.ok) {
    return `value ${r.value}`;
  }
  return `error ${r.error}`;
}
console.log(show({ ok: true, value: 5 }));        // value 5
console.log(show({ ok: false, error: "bad" }));   // error bad
```

---

**Recap**
- A discriminated union has one shared property with a different literal type in each member.
- Check it with `===`, and the compiler narrows to one member.
- Before the check, only the shared property can be read.
- The discriminant must be a literal type, not `string`.
- The discriminant can be named `kind`, `type`, `status`, or be a `true` / `false` property.

**Next:** open `exercises.md` for today's project and challenges.
