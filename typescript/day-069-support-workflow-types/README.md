# Day 69: Give It a Name 🎫 — Type Aliases Beyond Functions

**Time:** 20 minutes. Create `day69.ts` and code along. Run it with `npx tsx day69.ts`.

## What you are learning today, and why

**Concept:** a `type` alias gives a name to **any** type: a number, a union, a function, a tuple (a list with a fixed size), or two object types joined with `&`. You also learn when to pick `type` and when to pick `interface`.

**Why it matters at work:** `userId: UserId` tells the reader far more than `userId: number`, and a union of exact words (`"low" | "high"`) lets the compiler reject typos. One name, defined once, is used everywhere.

---

## The story

You run a gym with classes. Each class has an id, a level (easy or hard), a coach, and opening hours. Today you give names to all these small pieces.

---

## An alias is a name for any type

```ts
type ClassId = number;
type Title = string;

const id: ClassId = 42;
const title: Title = "Yoga";
console.log(id, title);   // 42 Yoga
```

`ClassId` is another name for `number`. Its value is meaning: `classId: ClassId` tells the reader more than `classId: number`. If ids later become text, you change one line.

---

## A union alias, and a limited set of words

Name a union once and reuse it.

```ts
type Reference = string | number;

function show(ref: Reference): string {
  if (typeof ref === "number") {
    return `#${ref}`;
  }
  return ref;
}

console.log(show(7));        // #7
console.log(show("C-7"));    // C-7
```

A union of exact words limits a value to a few allowed choices:

```ts
type Level = "easy" | "hard";

const ok: Level = "hard";
const bad: Level = "medium";   // ERROR: not one of the allowed words
```

```
Type '"medium"' is not assignable to type 'Level'.
```

When a list should hold such words, annotate it, or its items are plain `string`:

```ts
type Level = "easy" | "hard";

function describe(level: Level): string {
  return `Level: ${level}`;
}

const plain = ["easy", "hard"];
const typed: Level[] = ["easy", "hard"];

console.log(describe(typed[0]));   // Level: easy
console.log(describe(plain[0]));   // ERROR: plain items are string, not Level
```

```
Argument of type 'string' is not assignable to parameter of type 'Level'.
```

---

## A function alias

A function type says which parameters and result a function must have. Name it once.

```ts
type Spot = { x: number; y: number };
type Printer = (s: Spot) => string;

const show: Printer = (s) => `(${s.x}, ${s.y})`;
console.log(show({ x: 1, y: 2 }));   // (1, 2)
```

Because `show` is annotated with `Printer`, its parameter `s` needs no type of its own.

A function can also take such a function as a parameter:

```ts
type Spot = { x: number; y: number };
type Printer = (s: Spot) => string;

function printAll(list: Spot[], printer: Printer): void {
  for (const s of list) {
    console.log(printer(s));
  }
}

const brackets: Printer = (s) => `[${s.x}, ${s.y}]`;
printAll([{ x: 1, y: 2 }, { x: 3, y: 4 }], brackets);
// [1, 2]
// [3, 4]
```

---

## A tuple alias

A **tuple** is a list with a fixed number of items, where each position has its own type. `[number, number]` means "exactly two numbers".

```ts
type Hours = [number, number];

const opening: Hours = [9, 17];
console.log(opening[0], opening[1]);   // 9 17

const wrong: Hours = [9];              // ERROR: one item, two required
```

```
Type '[number]' is not assignable to type 'Hours'.
  Source has 1 element(s) but target requires 2.
```

A function can use a tuple, and a tuple can contain another tuple's alias:

```ts
type Hours = [number, number];
type Shift = [string, Hours];

function isOpen(hour: number, window: Hours): boolean {
  return hour >= window[0] && hour < window[1];
}

function whoWorks(hour: number, shifts: Shift[]): string {
  for (const shift of shifts) {
    if (isOpen(hour, shift[1])) {
      return shift[0];
    }
  }
  return "nobody";
}

const shifts: Shift[] = [
  ["Kim", [6, 12]],
  ["Lee", [12, 20]],
];

console.log(isOpen(12, [6, 12]));      // false
console.log(whoWorks(12, shifts));     // Lee
console.log(whoWorks(22, shifts));     // nobody
```

`isOpen` includes the first hour and **not** the last (`<`), so `12` belongs to Lee, not Kim. `shift[0]` is the name, `shift[1]` is the hours.

---

## Combine types with `&`

`&` builds a new type that has **all** the properties of both. It is called an intersection.

```ts
type Named = { name: string };
type Aged = { age: number };
type Member = Named & Aged;

const ana: Member = { name: "Ana", age: 31 };
console.log(ana);   // { name: 'Ana', age: 31 }
```

`Member` needs both `name` and `age`. `type A = B & { extra: string }` is the type version of `interface A extends B`.

To add one property to an existing object, copy it with the spread `...`:

```ts
type Named = { name: string };
type Status = "open" | "closed";
type NamedWithStatus = Named & { status: Status };

function withStatus(n: Named, status: Status): NamedWithStatus {
  return { ...n, status: status };
}

console.log(withStatus({ name: "Yoga" }, "open"));
// { name: 'Yoga', status: 'open' }
```

---

## Using an alias as a parameter

A literal-union alias works nicely as a parameter, and a loop over a typed list calls it for every value:

```ts
type Level = "easy" | "hard";
type Course = { title: string; level: Level };

function byLevel(list: Course[], level: Level): Course[] {
  return list.filter((c) => c.level === level);
}

const courses: Course[] = [
  { title: "Yoga", level: "easy" },
  { title: "Boxing", level: "hard" },
  { title: "Walking", level: "easy" },
];

const order: Level[] = ["easy", "hard"];
for (const level of order) {
  const titles = byLevel(courses, level).map((c) => c.title);
  console.log(`${level}: ${titles.join(", ")}`);
}
// easy: Yoga, Walking
// hard: Boxing
```

---

## `type` versus `interface`

For objects they do almost the same. The differences:

- **Only `type`** can name a union, a tuple or a plain type.
- **Interfaces** use `extends`. Types use `&`.
- **Interfaces can be reopened**: two with the same name are merged. Two aliases with the same name are an error.

```ts
interface Box {
  width: number;
}

interface Box {
  height: number;
}

const box: Box = { width: 2, height: 3 };
console.log(box);   // { width: 2, height: 3 }
```

```ts
type Spot = { x: number };
type Spot = { y: number };   // ERROR: the name is taken
```

```
Duplicate identifier 'Spot'.
```

A simple rule for this course: use `interface` for the shape of an object that other code may extend, and `type` for everything else (unions, functions, tuples, short names). Be consistent inside one project.

---

## Your turn 🎯

Open `exercises.md`. Same ideas with support tickets: ids, priorities, a tuple for opening hours, and a `&` type for a ticket with an agent.

**Remember:** `type Name = anyType` names a number, a union, an object, a function or a tuple. `A & B` combines two object types. Only `type` can alias unions and tuples; only `interface` can be merged and uses `extends`.
