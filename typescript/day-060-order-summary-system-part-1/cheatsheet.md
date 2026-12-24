# Day 60 Cheatsheet: Objects, Part 1

**In one sentence:** an object groups named values (properties) that belong to one thing.
**Use it when:** one thing has several facts (a name, a price, a count) and you want to keep them together.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| make an object | `const snack = { food: "Apple", grams: 150 };` | an object |
| read a property | `snack.grams` | `150` |
| change a property | `snack.grams = 200;` | allowed, even with `const` |
| a list of objects | `const basket = [{ ... }, { ... }];` | an array |
| one object from the list | `basket[1]` | the second object |
| a property of one of them | `basket[1].food` | `Bread` |
| add an object to the end | `basket.push({ food: "Cheese", grams: 200, count: 1 });` | list grows by 1 |
| number of objects | `basket.length` | `3` |

## Pattern (copy and change)
```ts
const basket = [
  { food: "Apple", grams: 150, count: 4 },
  { food: "Bread", grams: 400, count: 1 },
];

let pieces = 0;
let totalGrams = 0;
for (const thing of basket) {
  console.log(`${thing.food}: ${thing.count} x ${thing.grams}`);
  pieces += thing.count;
  totalGrams += thing.grams * thing.count;
}
console.log(`Pieces: ${pieces}, Total: ${totalGrams}`);
// Apple: 4 x 150
// Bread: 1 x 400
// Pieces: 5, Total: 1000
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| `Property 'fod' does not exist on type '{ food: string; grams: number; }'. Did you mean 'food'?` | a typo in the property name | use the name TypeScript suggests |
| `Type 'string' is not assignable to type 'number'` | wrong type of value for the property | assign the same type |
| `Property 'colour' does not exist on type ...` | you cannot add a property this way | write it in the object when you make it |
| total is wrong | the running total did not start at 0, or was inside the loop | `let total = 0;` before the loop |
| the total did not change after an edit | you printed an old variable | run the loop again after the change |

## Remember
- Read with a dot, change with `=`.
- `const` stops you replacing the object, not changing a property.
- A list of objects: loop and keep a running total that starts at 0.
- Work numbers out from the data. Never type results in by hand.
