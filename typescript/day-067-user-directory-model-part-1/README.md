# Day 67: The Contract 📝 — Interfaces, Part 1

**Time:** 20 minutes. Create `day67.ts` and code along. Run it with `npx tsx day67.ts`.

## What you are learning today, and why

**Concept:** an `interface` names the shape of an object, like the `type` alias you already know. It also lets you mark a property **optional** (`note?: string`) or **readonly** (`readonly id: number`), and you can use it for parameters, return values and lists.

**Why it matters at work:** real records have fields that are not always there (a phone number) and fields that must never change (an id). The interface is the written contract that says which is which, and the compiler enforces it.

---

## The story

You keep a recipe book. Every recipe has an id that never changes, a title, a number of minutes, whether it is vegetarian, and sometimes a note.

---

## An interface names an object shape

It does the same job as `type Name = { ... }`: it lists the properties and their types, and exists only for the compiler.

```ts
interface Recipe {
  id: number;
  title: string;
  minutes: number;
}

const soup: Recipe = { id: 1, title: "Soup", minutes: 30 };
console.log(soup.title);   // Soup
```

Read it piece by piece:
- `interface Recipe` creates the name `Recipe`.
- There is **no `=` sign**, unlike `type`.
- Properties are listed as `name: type;`.
- All the errors you know (missing property, wrong type, unknown property) work the same way.

---

## Optional properties with `?`

Some data is not always there. A question mark after the name makes the property **optional**: the object may have it or not.

```ts
interface Recipe {
  id: number;
  title: string;
  note?: string;
}

const soup: Recipe = { id: 1, title: "Soup" };   // no note: fine
console.log(soup.note);                           // undefined

soup.note = "needs salt";
console.log(soup.note);                           // needs salt
```

`note?: string` means the type of `note` is `string | undefined`.

---

## Using an optional property safely

Because the value may be `undefined`, TypeScript makes you handle that case. Three tools:

```ts
interface Recipe {
  id: number;
  title: string;
  note?: string;
}

const soup: Recipe = { id: 1, title: "Soup", note: "needs salt" };
const pie: Recipe = { id: 2, title: "Pie" };

const n: string | undefined = soup.note;
if (n !== undefined) {
  console.log(n.length);               // 10
}
console.log(pie.note ?? "no note");    // no note
console.log(pie.note?.length);         // undefined
```

- `if (n !== undefined)` checks first, then uses the value.
- `a ?? b` means "`a`, or `b` when `a` is `undefined`".
- `a?.length` means "`a.length`, or `undefined` if `a` is `undefined`" (no crash).

Without a check, TypeScript refuses:

```ts
interface Recipe {
  id: number;
  title: string;
  note?: string;
}

const pie: Recipe = { id: 2, title: "Pie" };

console.log(pie.note.length);    // ERROR: it may be undefined
const x: string = pie.note;      // ERROR: string | undefined is not a string
```

```
'pie.note' is possibly 'undefined'.
Type 'string | undefined' is not assignable to type 'string'.
```

---

## Read-only properties

`readonly` before a name means the property can be set when the object is created, and never changed afterwards. Use it for things like an id.

```ts
interface Recipe {
  readonly id: number;
  title: string;
}

const soup: Recipe = { id: 1, title: "Soup" };

soup.title = "Tomato soup";   // fine
soup.id = 5;                  // ERROR: id is read-only
```

```
Cannot assign to 'id' because it is a read-only property.
```

The check happens only at compile time.

---

## Interfaces as parameter and return types

A function can ask for a full `Recipe`, and a function can build and return one. The `User | undefined` style of result is also common, when something might not be found.

**Input:** a `Recipe`. **Output:** a `string`.

```ts
interface Recipe {
  readonly id: number;
  title: string;
  minutes: number;
  note?: string;
}

function describe(recipe: Recipe): string {
  const note = recipe.note ?? "no note";
  return `#${recipe.id} ${recipe.title} (${recipe.minutes} min) - ${note}`;
}

function makeRecipe(id: number, title: string): Recipe {
  return {
    id: id,
    title: title,
    minutes: 15,
  };
}

console.log(describe({ id: 1, title: "Soup", minutes: 30, note: "needs salt" }));
// #1 Soup (30 min) - needs salt
console.log(describe(makeRecipe(2, "Pie")));
// #2 Pie (15 min) - no note
```

`makeRecipe` builds one object from its parameters. A property that needs a calculation can use a method: `title.toLowerCase()` gives the title in lower case, and `toLowerCase()` plus `"@mail.com"` builds text from it.

---

## Lists of interfaces: filter, count and add

`Recipe[]` works like any typed list. `filter` keeps some, a loop counts, and `push` adds one.

```ts
interface Recipe {
  readonly id: number;
  title: string;
  vegetarian: boolean;
  note?: string;
}

const book: Recipe[] = [
  { id: 1, title: "Soup", vegetarian: true, note: "needs salt" },
  { id: 2, title: "Stew", vegetarian: false },
  { id: 3, title: "Salad", vegetarian: true },
];

const veg: Recipe[] = book.filter((r) => r.vegetarian);
console.log(`Vegetarian: ${veg.length}`);   // Vegetarian: 2

let withNote = 0;
for (const r of book) {
  if (r.note !== undefined) {
    withNote += 1;
  }
}
console.log(`With a note: ${withNote}`);    // With a note: 1

const meatNames: string[] = [];
for (const r of book) {
  if (!r.vegetarian) {
    meatNames.push(r.title);
  }
}
console.log(`Not vegetarian: ${meatNames.join(", ")}`);   // Not vegetarian: Stew

book.push({ id: 4, title: "Curry", vegetarian: true });
console.log(`Recipes: ${book.length}`);   // Recipes: 4
```

---

## Find one, and handle "not found"

`find` returns the object, or `undefined` when nothing matches. A function that looks something up says so in its return type: `Recipe | undefined`. You must check the result before you use it.

```ts
interface Recipe {
  readonly id: number;
  title: string;
  vegetarian: boolean;
  note?: string;
}

function findById(list: Recipe[], id: number): Recipe | undefined {
  return list.find((r) => r.id === id);
}

const book: Recipe[] = [
  { id: 1, title: "Soup", vegetarian: true },
  { id: 2, title: "Stew", vegetarian: false },
];

const stew = findById(book, 2);
if (stew !== undefined) {
  stew.note = "slow cook";          // change the found object
  console.log(`${stew.title}: ${stew.note}`);   // Stew: slow cook
}

console.log(`Found 9: ${findById(book, 9) !== undefined}`);   // Found 9: false
console.log(book[1].note);                                    // slow cook
```

The found object **is** the one in the list, so changing it changes the list.

A function can also report success with a `boolean`: `false` when there is no such recipe, `true` after the change.

```ts
interface Recipe {
  readonly id: number;
  title: string;
  vegetarian: boolean;
}

function findById(list: Recipe[], id: number): Recipe | undefined {
  return list.find((r) => r.id === id);
}

function makeVegetarian(list: Recipe[], id: number): boolean {
  const found = findById(list, id);
  if (found === undefined) {
    return false;
  }
  found.vegetarian = true;
  return true;
}

const book: Recipe[] = [
  { id: 1, title: "Soup", vegetarian: true },
  { id: 2, title: "Stew", vegetarian: false },
];

console.log(`Changed 2: ${makeVegetarian(book, 2)}`);   // Changed 2: true
console.log(`Changed 9: ${makeVegetarian(book, 9)}`);   // Changed 9: false
```

---

## A second optional property

Adding another optional property to an interface works the same way. A function that uses it checks for `undefined` first:

```ts
interface Recipe {
  readonly id: number;
  title: string;
  nickname?: string;
}

function displayName(recipe: Recipe): string {
  if (recipe.nickname !== undefined) {
    return `${recipe.title} (${recipe.nickname})`;
  }
  return recipe.title;
}

console.log(displayName({ id: 1, title: "Soup" }));                    // Soup
console.log(displayName({ id: 2, title: "Spaghetti", nickname: "SP" }));  // Spaghetti (SP)
```

---

## Your turn 🎯

Open `exercises.md`. Same ideas with users (`email`, optional `phone`, readonly `id`). Write the interface first, then one function at a time, and run after each.

**Remember:** an interface is the written contract for an object. `?` means it may be missing (check it before you use it), `readonly` means it can never be changed, and a lookup that may fail returns `Thing | undefined`.
