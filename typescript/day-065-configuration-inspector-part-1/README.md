# Day 65: Peek Inside the Box 🔍 — Object Utility Methods, Part 1

**Time:** 20 minutes. Create `day65.ts` and code along. Run it with `npx tsx day65.ts`.

## What you are learning today, and why

**Concept:** `Object.keys`, `Object.values` and `Object.entries` turn the properties of an object into arrays, so you can go through **all** the properties without writing their names. Entries give you each key together with its value.

**Why it matters at work:** settings, form data and API replies are objects whose properties you often do not know in advance. These three methods let you list them, count them, check them and total them in a loop.

---

## The story

A child brings a lunchbox to school. You do not know in advance what is in it, so you cannot write `lunchbox.sandwiches`. You want to look at **everything** inside, whatever it is.

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  fruit: "apple",
  drinks: 1,
  nutFree: true,
  sealed: false,
};

console.log(lunchbox.owner);   // Mia
```

---

## `Object.keys`: the names of the properties

`Object.keys(obj)` returns an array with the property names. A property name is also called a **key**. The result is a normal `string[]`, so `.length`, loops and `.join` all work.

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  fruit: "apple",
  drinks: 1,
  nutFree: true,
  sealed: false,
};

const keys: string[] = Object.keys(lunchbox);
console.log(keys);                   // [ 'owner', 'sandwiches', 'fruit', 'drinks', 'nutFree', 'sealed' ]
console.log(keys.length);            // 6
console.log(`Keys: ${keys.join(", ")}`);
// Keys: owner, sandwiches, fruit, drinks, nutFree, sealed
```

An empty object has no keys: `Object.keys({}).length` is `0`.

---

## `Object.values`: the values

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  fruit: "apple",
};

const values = Object.values(lunchbox);
console.log(values);   // [ 'Mia', 2, 'apple' ]
```

The values have different types, so TypeScript types `values` as `(string | number)[]`, a union of all the value types.

---

## `Object.entries`: key and value together

An **entry** is a small array of two items: the key at index 0 and the value at index 1. `Object.entries` returns an array of entries.

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  nutFree: true,
};

const entries = Object.entries(lunchbox);
console.log(entries);
// [ [ 'owner', 'Mia' ], [ 'sandwiches', 2 ], [ 'nutFree', true ] ]
console.log(entries[1][0], entries[1][1]);   // sandwiches 2
```

To read one entry, use `entry[0]` for the key and `entry[1]` for the value.

---

## Loop over the entries

`for...of` over `Object.entries` gives you one entry per round:

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  nutFree: true,
};

for (const entry of Object.entries(lunchbox)) {
  console.log(entry[0], "=", entry[1]);
}
// owner = Mia
// sandwiches = 2
// nutFree = true
```

You never wrote a property name inside the loop. If you add `fruit: "apple"` to the object, a new line appears and the loop does not change.

---

## Check the type of each value

Values can have different types, so check with `typeof` before you use one as a number or as text. It gives back a word: `"string"`, `"number"` or `"boolean"`.

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  fruit: "apple",
  drinks: 1,
  nutFree: true,
};

for (const entry of Object.entries(lunchbox)) {
  console.log(`${entry[0]} = ${entry[1]} (${typeof entry[1]})`);
}
// owner = Mia (string)
// sandwiches = 2 (number)
// fruit = apple (string)
// drinks = 1 (number)
// nutFree = true (boolean)
```

To add up only the numbers, check each value first:

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  fruit: "apple",
  drinks: 1,
  nutFree: true,
};

let numbers = 0;
for (const value of Object.values(lunchbox)) {
  if (typeof value === "number") {
    numbers += value;
  }
}
console.log(`Sum of numbers: ${numbers}`);   // Sum of numbers: 3
```

Without the `typeof` check, TypeScript reports an error on `numbers += value`, because `value` might be text or a flag.

---

## Collect the keys that match a condition

Make an empty list before the loop, `push` the key when the condition is true, then `join`. Compare with `=== true` or `=== false` to pick flags exactly.

```ts
const lunchbox = {
  owner: "Mia",
  nutFree: true,
  sealed: false,
  warm: false,
  fresh: true,
};

const on: string[] = [];
const off: string[] = [];
for (const entry of Object.entries(lunchbox)) {
  if (entry[1] === true) {
    on.push(entry[0]);
  } else if (entry[1] === false) {
    off.push(entry[0]);
  }
}
console.log(`On: ${on.join(", ")}`);     // On: nutFree, fresh
console.log(`Off: ${off.join(", ")}`);   // Off: sealed, warm
```

`owner` is text, so it matches neither test and is left out.

---

## Turn entries into text

`map` turns each entry into one text, and `.join` glues the texts into one line. A condition can give a different text for different values.

```ts
const lunchbox = {
  sandwiches: 2,
  fruit: 0,
  drinks: 1,
};

const oneLine = Object.entries(lunchbox)
  .map((entry) => `${entry[0]}=${entry[1]}`)
  .join("; ");
console.log(oneLine);   // sandwiches=2; fruit=0; drinks=1

for (const entry of Object.entries(lunchbox)) {
  if (entry[1] === 0) {
    console.log(`${entry[0]}: none left`);
  } else {
    console.log(`${entry[0]}: ${entry[1]} left`);
  }
}
// sandwiches: 2 left
// fruit: none left
// drinks: 1 left
```

---

## Sort the entries by the type of the value

Check the type with `typeof`, one branch per kind of value, and put each in its own collector. Make the collectors before the loop.

```ts
const lunchbox = {
  owner: "Mia",
  sandwiches: 2,
  fruit: "apple",
  drinks: 1,
  nutFree: true,
  sealed: false,
};

const textKeys: string[] = [];
let numberSum = 0;
const trueFlags: string[] = [];
for (const entry of Object.entries(lunchbox)) {
  if (typeof entry[1] === "string") {
    textKeys.push(entry[0]);
  } else if (typeof entry[1] === "number") {
    numberSum += entry[1];
  } else if (entry[1] === true) {
    trueFlags.push(entry[0]);
  }
}
console.log(`Text keys: ${textKeys.join(", ")}`);   // Text keys: owner, fruit
console.log(`Number sum: ${numberSum}`);            // Number sum: 3
console.log(`True flags: ${trueFlags.join(", ")}`); // True flags: nutFree
```

`sealed: false` is a boolean but not `true`, so it is skipped.

---

## The result is a copy

`Object.keys`, `Object.values` and `Object.entries` build **new arrays**. Changing those arrays does not change the object. The keys are always `string`.

---

## Your turn 🎯

Open `exercises.md`. Same ideas with a configuration object (host, port, flags). Do not write any property name of the object in your loops: the whole point is that you do not need to.

**Remember:** `keys` are names, `values` are values, `entries` are `[key, value]` pairs. Check `typeof` before you use a value as a number.
