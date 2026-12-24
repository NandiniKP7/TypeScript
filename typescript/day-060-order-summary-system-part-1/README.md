# Day 60: What's in the Basket? 🛒 — Objects, Part 1

**Time:** 20 minutes. Create `day60.ts` and code along. Run it with `npx tsx day60.ts`.

## What you are learning today, and why

**Concept:** an **object** groups values that belong to one thing and gives each value a name. You read a value with a dot (`snack.grams`), change it with `=`, keep many objects in an array, and calculate totals from their properties.

**Why it matters at work:** almost all real data (a user, an order, a loan record) is an object, and most of it comes as a list of objects. If you can read, change and total them, you can work with almost any data.

---

## The story

You are packing a picnic basket. Each thing in the basket has a name, a weight and a count. Today you describe the basket in code and answer: *how many things? how heavy?*

---

## An object groups values that belong together

An array is a list in order. An **object** gives each value a name. Each named value is a **property**. Writing an object directly in the code is called an **object literal**.

```ts
const snack = { food: "Apple", grams: 150, packed: true };

console.log(snack);
// { food: 'Apple', grams: 150, packed: true }
```

Read it piece by piece:
- `{ ... }` marks the object.
- `food:` is the property **name** (also called the key).
- `"Apple"` is the property **value**.
- Properties are separated by commas.

---

## Read a property with a dot

Write the object name, a dot, then the property name. This is called **dot notation**.

```ts
const snack = { food: "Apple", grams: 150, packed: true };

console.log(snack.food);     // Apple
console.log(snack.grams);    // 150
console.log(snack.packed);   // true
```

TypeScript remembers the **shape**: which properties the object has and the type of each. Here `food` is a `string`, `grams` is a `number` and `packed` is a `boolean`. You did not have to write that down.

---

## Change a property

Assign with `=`, the same way as a variable:

```ts
const snack = { food: "Apple", grams: 150, packed: true };

snack.grams = 200;
console.log(snack.grams);   // 200
```

This works even though `snack` is a `const`. `const` means the name `snack` always points at the same object. It does not freeze what is inside.

---

## The shape is fixed: TypeScript catches mistakes

```ts
const snack = { food: "Apple", grams: 150 };

console.log(snack.brand);    // ERROR: this property does not exist
snack.grams = "many";        // ERROR: a number cannot become text
snack.colour = "red";        // ERROR: you cannot add a new property this way
console.log(snack.fod);      // ERROR: a typo
```

The compiler says:

```
Property 'brand' does not exist on type '{ food: string; grams: number; }'.
Type 'string' is not assignable to type 'number'.
Property 'colour' does not exist on type '{ food: string; grams: number; }'.
Property 'fod' does not exist on type '{ food: string; grams: number; }'. Did you mean 'food'?
```

A typo in a property name is a compile error, not a silent `undefined`. TypeScript even suggests the right name. That is how it catches mistakes before you run the program.

---

## An array of objects

Most real data is a list of objects. Use an index to get one object, then a dot to get a property.

```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
];

console.log(basket.length);         // 2
console.log(basket[1].food);        // Bread
basket[0].count = 6;                // change a property inside the list
console.log(basket[0].count);       // 6
```

`basket[1]` is the second object (counting starts at 0). `.food` reads from it.

---

## Loop over the objects

`for...of` gives you one object per round:

```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
];

for (const thing of basket) {
  console.log(thing.food, thing.count);
}
// Apple 4
// Bread 1
```

---

## Calculate from properties

Properties are ordinary values. Use them in maths and in template text:

```ts
const thing = { food: "Apple", grams: 150, count: 4 };

const lineWeight = thing.grams * thing.count;
console.log(lineWeight);                           // 600
console.log(`${thing.food}: ${thing.count} x ${thing.grams} = ${lineWeight}`);
// Apple: 4 x 150 = 600
```

**Input:** one object. **Output:** a line of text and a number worked out from two properties.

---

## Total a whole list: the running total

A `let` total before the loop, and add to it inside the loop:

```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
  { food: "Juice", grams: 500, count: 2 },
];

let totalGrams = 0;
for (const thing of basket) {
  totalGrams += thing.grams * thing.count;
}
console.log(`Total: ${totalGrams}`);   // Total: 2000
```

`totalGrams += x` means "add `x` to `totalGrams`".

**Adding up one property only** is the same loop with a different thing added:

```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
  { food: "Juice", grams: 500, count: 2 },
];

let pieces = 0;
for (const thing of basket) {
  pieces += thing.count;
}
console.log(`Pieces: ${pieces}`);   // Pieces: 7
```

---

## Two totals in one loop

You can keep as many running totals as you need. Start each at 0 before the loop, and update each inside it:

```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
  { food: "Juice", grams: 500, count: 2 },
];

let pieces = 0;
let totalGrams = 0;
for (const thing of basket) {
  pieces += thing.count;
  totalGrams += thing.grams * thing.count;
}
console.log(`Pieces: ${pieces}`);       // Pieces: 7
console.log(`Total: ${totalGrams}`);    // Total: 2000
```

Decimals work the same way: `1.5 * 4` is `6`.

---

## Add a new object to the list

`push` puts one new element at the **end** of an array. The new element can be an object literal:

```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
];

basket.push({ food: "Cheese", grams: 200, count: 1 });

console.log(basket.length);          // 3
console.log(basket[2].food);         // Cheese
```

---

## Change a property, then calculate again

Totals are worked out from the data **when the loop runs**. So change the data first, then run the loop again to get the new answer. Never type a result in by hand.

```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
];

let before = 0;
for (const thing of basket) {
  before += thing.grams * thing.count;
}
console.log(`Total: ${before}`);   // Total: 1000

basket[1].count = 3;

let after = 0;
for (const thing of basket) {
  after += thing.grams * thing.count;
}
console.log("After change:");
console.log(`Total: ${after}`);    // Total: 1800
// After change:
// Total: 1800
```

---

## Your turn 🎯

Open `exercises.md`. Same ideas with an order of items (name, price, quantity). Work every number out from the data with a loop.

**Remember:** an object groups named values. Read with a dot, change with `=`. For a list of objects, loop and keep a running total.
