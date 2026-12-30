# Day 66: Open Any Drawer 🗄️ — Object Utility Methods, Part 2

**Time:** 20 minutes. Create `day66.ts` and code along. Run it with `npx tsx day66.ts`.

## What you are learning today, and why

**Concept:** bracket notation (`hero["health"]`) lets you choose a property **while the program runs**, with a variable. You also learn dictionaries (an object with any text keys), what happens when a key is missing, and how to compare two objects setting by setting.

**Why it matters at work:** settings, environment variables and form fields are often chosen by name at run time. If you can read, compare and count them by name, you can write one loop instead of ten copies of the same code.

---

## The story

You are building a game. Every hero has a few stats. Today you write code that can read **any** stat by name, compare a hero before and after a battle, and count items in a backpack whose contents you do not know in advance.

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

const rae: Hero = { name: "Rae", health: 90, level: 3, flying: false };
console.log(rae.health);   // 90
```

---

## Bracket notation: the same property, written as text

Besides `rae.health`, you can write the property name as text inside square brackets. It means the same thing.

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

const rae: Hero = { name: "Rae", health: 90, level: 3, flying: false };

console.log(rae["health"]);   // 90
console.log(rae.health);      // 90
```

Brackets matter because the text can come from a **variable**. That is called **dynamic property access**: the property is chosen while the program runs.

---

## A variable key must be an exact name

A plain `string` could be any text, even a name that does not exist. TypeScript refuses it:

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

const rae: Hero = { name: "Rae", health: 90, level: 3, flying: false };

const k: string = "health";
console.log(rae[k]);          // ERROR: a plain string is not accepted as a key
console.log(rae["helth"]);    // ERROR: a typo
```

```
Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'Hero'.
  No index signature with a parameter of type 'string' was found on type 'Hero'.
Property 'helth' does not exist on type 'Hero'. Did you mean 'health'?
```

The fix is to give the key a type that lists the exact property names, as a union of exact texts:

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

type StatName = "name" | "health" | "level" | "flying";

const rae: Hero = { name: "Rae", health: 90, level: 3, flying: false };

const key: StatName = "health";
console.log(rae[key]);   // 90
```

`"name" | "health" | "level" | "flying"` means the value must be one of these four exact texts. Now a typo in `key` is caught too.

---

## A function that reads any stat

**Input:** a hero and a stat name. **Output:** the value of that stat. Its type is a union, because the stats have different types.

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

type StatName = "name" | "health" | "level" | "flying";

function read(h: Hero, stat: StatName): string | number | boolean {
  return h[stat];
}

const rae: Hero = { name: "Rae", health: 90, level: 3, flying: false };
const sam: Hero = { name: "Sam", health: 55, level: 7, flying: true };

console.log(`Rae health: ${read(rae, "health")}`);   // Rae health: 90
console.log(`Sam health: ${read(sam, "health")}`);   // Sam health: 55
console.log(`Sam name: ${read(sam, "name")}`);       // Sam name: Sam
```

The function body is one lookup. Calling `read(rae, "colour")` is a compile error.

---

## Loop over the names to compare two objects

Keep the list of names in an array typed `StatName[]`, so each name is accepted as a key. For each name, compare the value in both objects.

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

type StatName = "name" | "health" | "level" | "flying";

const before: Hero = { name: "Rae", health: 90, level: 3, flying: false };
const after: Hero = { name: "Rae", health: 55, level: 4, flying: false };

const stats: StatName[] = ["name", "health", "level", "flying"];

console.log("Changed after the battle:");
let changed = 0;
for (const stat of stats) {
  if (before[stat] !== after[stat]) {
    console.log(`  ${stat}: ${before[stat]} -> ${after[stat]}`);
    changed += 1;
  }
}
console.log(`Changed: ${changed} of ${stats.length}`);
// Changed after the battle:
//   health: 90 -> 55
//   level: 3 -> 4
// Changed: 2 of 4
```

One loop covers every stat. If you add a stat to `Hero` and to `StatName`, the loop needs no change.

---

## Dictionaries: any text key, one type of value

Sometimes you do not know the names ahead of time (item names, words, ids). A type with an **index signature** says: "any text key is allowed, and every value has this type".

```ts
type Backpack = { [item: string]: number };

const pack: Backpack = {};
pack["potion"] = 2;
pack["torch"] = 5;
pack.potion += 1;
console.log(pack);                       // { potion: 3, torch: 5 }
console.log(Object.keys(pack).length);   // 2
```

Read `{ [item: string]: number }` as: "an object whose keys are text (`item` is only a label) and whose values are numbers". You can add new keys at any time.

---

## Reading a key that is not there

```ts
type Backpack = { [item: string]: number };

const pack: Backpack = { potion: 3, torch: 5 };

console.log(pack["rope"]);   // undefined
```

**Watch out:** TypeScript believes `pack["rope"]` is a `number`, because the type says every value is a number. At run time it is `undefined`. There are three safe ways to ask:

```ts
type Backpack = { [item: string]: number };

const pack: Backpack = { potion: 3, torch: 5 };

const rope: number | undefined = pack["rope"];   // tell the truth in the type
if (rope === undefined) {
  console.log("no rope");                         // no rope
}

console.log("torch" in pack);        // true  (is the key there?)
console.log("rope" in pack);         // false

console.log(pack["rope"] ?? 0);      // 0     (the value, or 0 when it is undefined)
console.log(pack["torch"] ?? 0);     // 5
```

`a ?? b` means "`a`, unless `a` is `undefined` (or `null`), then `b`". It is the short way to give a fallback.

---

## Count things into a dictionary

A very common job: count how many times each thing appears. For each thing, add 1 to its count. A key that is not there yet counts as 0.

```ts
type Counts = { [name: string]: number };

const found: string[] = ["potion", "torch", "potion", "rope", "potion"];
const counts: Counts = {};

for (const item of found) {
  counts[item] = (counts[item] ?? 0) + 1;
}
console.log(counts);   // { potion: 3, torch: 1, rope: 1 }
```

The same idea works with `typeof`: count how many stats are text, numbers or flags.

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

type StatName = "name" | "health" | "level" | "flying";

type Counts = { [typeName: string]: number };

const rae: Hero = { name: "Rae", health: 90, level: 3, flying: false };
const stats: StatName[] = ["name", "health", "level", "flying"];

const counts: Counts = {};
for (const stat of stats) {
  const t: string = typeof rae[stat];
  counts[t] = (counts[t] ?? 0) + 1;
}
console.log(counts);   // { string: 1, number: 2, boolean: 1 }
```

---

## Save a note for each change

A dictionary of text can hold a message for each thing that changed. Items that did not change are simply never stored, so reading them gives `undefined`, and `??` supplies the fallback text.

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

type StatName = "name" | "health" | "level" | "flying";

type Notes = { [stat: string]: string };

const before: Hero = { name: "Rae", health: 90, level: 3, flying: false };
const after: Hero = { name: "Rae", health: 55, level: 4, flying: false };
const stats: StatName[] = ["name", "health", "level", "flying"];

const notes: Notes = {};
for (const stat of stats) {
  if (before[stat] !== after[stat]) {
    notes[stat] = `${before[stat]} -> ${after[stat]}`;
  }
}

console.log(`Recorded: ${Object.keys(notes).length}`);   // Recorded: 2
console.log(`health: ${notes["health"] ?? "unchanged"}`);   // health: 90 -> 55
console.log(`flying: ${notes["flying"] ?? "unchanged"}`);   // flying: unchanged
```

---

## Indexed access types: the type of one property

Square brackets also work in a **type**. `Hero["health"]` means "the type of the `health` property of `Hero`".

```ts
type Hero = {
  name: string;
  health: number;
  level: number;
  flying: boolean;
};

const hp: Hero["health"] = 100;           // same as number
const tags: Hero["name"][] = ["a", "b"];  // same as string[]

console.log(hp + 1);   // 101
```

Its value is that it stays in sync: if `health` changes to a `string` in `Hero`, every `Hero["health"]` changes with it.

---

## Your turn 🎯

Open `exercises.md`. Same ideas with configuration settings (`current` against `defaults`) and environment variables. The key variable must have the type of exact names, not `string`.

**Remember:** brackets let a variable choose the property, but only a union of exact names is accepted as the key. A dictionary can have any text keys, and a missing key is `undefined`: use `??` for a fallback.
