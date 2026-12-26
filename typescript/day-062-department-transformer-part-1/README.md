# Day 62: Name Your Shapes 🏷️ — Typed Objects, Part 1

**Time:** 20 minutes. Create `day62.ts` and code along. Run it with `npx tsx day62.ts`.

## What you are learning today, and why

**Concept:** a `type` alias gives a name to the **shape** of an object (which properties it has, and the type of each). You then use that name for variables, lists (`Pet[]`), function parameters and return values, so TypeScript checks every object against the shape.

**Why it matters at work:** a record like a customer or a loan appears in dozens of places. With one named type, a typo or a wrong value is caught everywhere, and when the shape changes you change it in one place.

---

## The story

You help an animal shelter. Every pet has an id, a name, a species, an age and a flag saying whether it is adopted. You will describe that shape once, then use it everywhere.

---

## Name a shape with `type`

A type alias is a label for a type, written once and reused. This one names an object shape. Type names start with a capital letter by convention.

```ts
type Pet = {
  id: number;
  name: string;
  species: string;
  age: number;
  adopted: boolean;
};

const rex: Pet = { id: 1, name: "Rex", species: "dog", age: 4, adopted: false };
console.log(rex.name, rex.age);   // Rex 4
```

Read the type piece by piece:
- `type Pet =` creates the name `Pet`.
- Inside `{ }`, each line is `propertyName: type;`.
- A type alias creates no value. It exists only for the compiler and disappears when the program runs.

`const rex: Pet = ...` means: "`rex` must have exactly the shape of `Pet`".

---

## What the compiler catches

With the type in place, wrong objects are errors:

```ts
type Pet = {
  id: number;
  name: string;
  species: string;
  age: number;
  adopted: boolean;
};

const a: Pet = { id: 2, name: "Mia", species: "cat", age: "three", adopted: false };   // ERROR: age is text
const b: Pet = { id: 3, name: "Zed", species: "cat", adopted: false };                 // ERROR: age is missing
```

```
Type 'string' is not assignable to type 'number'.
Property 'age' is missing in type '{ id: number; name: string; species: string; adopted: false; }' but required in type 'Pet'.
```

---

## A list of typed objects

Add `[]` after the name, like any array type. `Pet[]` means "a list where every item is a `Pet`".

```ts
type Pet = {
  id: number;
  name: string;
  species: string;
  age: number;
  adopted: boolean;
};

const shelter: Pet[] = [
  { id: 1, name: "Rex", species: "dog", age: 4, adopted: false },
  { id: 2, name: "Mia", species: "cat", age: 2, adopted: true },
  { id: 3, name: "Bo", species: "dog", age: 7, adopted: false },
];

for (const pet of shelter) {
  console.log(pet.name, pet.adopted);
}
// Rex false
// Mia true
// Bo false
```

---

## Typed parameters and return values

A function can ask for a whole `Pet` and say what it gives back. Callers cannot pass anything else, and inside the function the editor offers only `id`, `name`, `species`, `age` and `adopted`.

**Input:** one `Pet`. **Output:** a `string`.

```ts
type Pet = {
  id: number;
  name: string;
  species: string;
  age: number;
  adopted: boolean;
};

function describe(pet: Pet): string {
  return `${pet.name} (${pet.species}): ${pet.age}`;
}

const shelter: Pet[] = [
  { id: 1, name: "Rex", species: "dog", age: 4, adopted: false },
  { id: 2, name: "Mia", species: "cat", age: 2, adopted: true },
];

for (const pet of shelter) {
  console.log(describe(pet));
}
// Rex (dog): 4
// Mia (cat): 2
```

---

## Count and add up only some of them

An `if` inside the loop decides which objects count. Two running totals start at 0 before the loop.

```ts
type Pet = {
  id: number;
  name: string;
  species: string;
  age: number;
  adopted: boolean;
};

const shelter: Pet[] = [
  { id: 1, name: "Rex", species: "dog", age: 4, adopted: false },
  { id: 2, name: "Mia", species: "cat", age: 2, adopted: true },
  { id: 3, name: "Bo", species: "dog", age: 7, adopted: false },
];

let waiting = 0;
let waitingAge = 0;
for (const pet of shelter) {
  if (!pet.adopted) {
    waiting += 1;
    waitingAge += pet.age;
  }
}
console.log(`Waiting: ${waiting}`);        // Waiting: 2
console.log(`Total age: ${waitingAge}`);   // Total age: 11
```

`!pet.adopted` means "not adopted".

---

## Find the biggest in a typed list

Keep the **whole best-so-far object**, not only a number, so you can print any property of it at the end. Start with the first object and replace it when a bigger one appears. `let oldest: Pet` says the variable always holds a `Pet`.

```ts
type Pet = {
  id: number;
  name: string;
  species: string;
  age: number;
  adopted: boolean;
};

const shelter: Pet[] = [
  { id: 1, name: "Rex", species: "dog", age: 4, adopted: false },
  { id: 2, name: "Mia", species: "cat", age: 2, adopted: true },
  { id: 3, name: "Bo", species: "dog", age: 7, adopted: false },
];

const waitingPets = shelter.filter((pet) => !pet.adopted);

let oldest: Pet = waitingPets[0];
for (const pet of waitingPets) {
  if (pet.age > oldest.age) {
    oldest = pet;
  }
}
console.log(`Oldest waiting: ${oldest.name} (${oldest.age})`);   // Oldest waiting: Bo (7)
```

`filter` keeps the objects whose test is true. It returns a new `Pet[]` and does not change `shelter`.

---

## Inline annotations: a shape written on the spot

You can also write the shape right where you need it, without a name. This is an **inline annotation**. It is fine for a shape used **once**.

A function that asks for fewer properties accepts a full `Pet`, because a `Pet` has everything the parameter asks for.

```ts
type Pet = {
  id: number;
  name: string;
  species: string;
  age: number;
  adopted: boolean;
};

function birthdayText(p: { name: string; age: number }): string {
  return `${p.name} turns ${p.age + 1}`;
}

const rex: Pet = { id: 1, name: "Rex", species: "dog", age: 4, adopted: false };
console.log(birthdayText(rex));   // Rex turns 5
```

When the same shape appears two or more times, give it a name with `type`. One name means one place to change it.

---

## Turn a list of objects into text

`map` turns each object into something else, and `.join` glues a list of texts into one text. Put them together to print a whole list on one line.

```ts
type Course = {
  code: string;
  credits: number;
  open: boolean;
};

function summary(c: Course): string {
  return `${c.code} (${c.credits} credits)`;
}

const courses: Course[] = [
  { code: "ART1", credits: 3, open: true },
  { code: "BIO2", credits: 4, open: false },
  { code: "CHM3", credits: 5, open: true },
];

const openCourses = courses.filter((c) => c.open);
console.log(openCourses.map(summary).join(", "));
// ART1 (3 credits), CHM3 (5 credits)

let credits = 0;
for (const c of openCourses) {
  credits += c.credits;
}
console.log(`Open credits: ${credits}`);   // Open credits: 8
```

`openCourses.map(summary)` calls `summary` once for each course and returns a `string[]`.

---

## Your turn 🎯

Open `exercises.md`. Same ideas with employees instead of pets. Write the `type` first, run after every requirement, and read any red error: it names the exact property.

**Remember:** `type Name = { ... }` names a shape. `Name[]` is a list of that shape. Use the name for variables, parameters and return types, and keep inline shapes for things used once.
