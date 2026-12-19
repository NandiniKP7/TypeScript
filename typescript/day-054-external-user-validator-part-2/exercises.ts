# Day 54 Exercises

## Today's project

A program with ten unknown values from outside: some are good users `{ name, age }`, others are missing properties, have the wrong types, or are not objects at all. A `User` guard (a non-empty name, a whole-number age from 0 to 120) decides which are valid. The program prints one line per value, then the counts, the names, the number of adults (age 18 or more) and the average age of the valid users. Copy the data below. It prints:

```ts
const incoming: unknown[] = [
  { name: "Ana", age: 31 },
  { name: "Ben" },
  null,
  "Cara",
  { name: "Dan", age: "40" },
  { name: "  ", age: 20 },
  { name: "Eve", age: 28, admin: true },
  [1, 2],
  { name: "Finn", age: -5 },
  { name: "Gus", age: 0 },
];
```

```
#1 valid: Ana (31)
#2 rejected
#3 rejected
#4 rejected
#5 rejected
#6 rejected
#7 valid: Eve (28)
#8 rejected
#9 rejected
#10 valid: Gus (0)
Valid: 3 Rejected: 7
Names: Ana, Eve, Gus
Adults: 2
Average age: 19.7
```

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenge 1: Is It an Object?
**Goal:** Write the reusable object guard.
**Requirements:** Write `isObject(value: unknown): value is object`. Write `describe(input: unknown): string` that returns `"object"` or `"not an object"`. Print the result for `{}`, `null`, `[1]`, `"x"` and `5`, in that order.
**Expected output:**
```
object
not an object
object
not an object
not an object
```
<details><summary>Hint 1</summary>Two things must be true: the `typeof` result is a certain word, and the value is not `null`.</details>
<details><summary>Hint 2</summary>The body has the shape `typeof value === "..." && value !== ...`. Put the guard's result in a `?:` or an `if` inside `describe`.</details>
<details><summary>Hint 3</summary>`return typeof value === "object" && value !== null;`</details>

## Challenge 2: Items With a Title
**Goal:** Write a guard for one required property and use it with `filter`.
**Requirements:** From `const raw: unknown[] = [{ title: "Intro" }, { title: 5 }, { name: "x" }, null, { title: "Setup" }]`, keep only the items that are objects with a `title` that is text. Print the titles joined with `, `.
**Expected output:**
```
Intro, Setup
```
<details><summary>Hint 1</summary>The guard's return type names the shape you are looking for, with the property and its type inside braces.</details>
<details><summary>Hint 2</summary>The return type is `value is { title: string }`. In the body, the checks come in this order: object, `"title" in value`, then the type of `value.title`.</details>
<details><summary>Hint 3</summary>`return isObject(value) && "title" in value && typeof value.title === "string";` Then `raw.filter(hasTitle)` and `map` to the titles.</details>

## Challenge 3 (stretch): Valid Products
**Goal:** Write a guard for a new type.
**Requirements:** Define `type Product = { name: string; price: number }`. Write `isProduct` so that `price` must be a number above 0. From `[{ name: "Pen", price: 3 }, { name: "Free", price: 0 }, { name: "Book", price: 12 }, { name: "Odd", price: "9" }, "Lamp"]` print the number of valid products, then their total price.
**Expected output:**
```
2
15
```
<details><summary>Hint 1</summary>Follow the same pattern as `isUser`, and add one more check for the price rule.</details>
<details><summary>Hint 2</summary>Sum with a `for...of` loop over the filtered list.</details>

## Challenge 4 (stretch): Find the Missing Check
**Goal:** Fix an incomplete guard.
**Requirements:** Run this code. It crashes. Change only the guard so the output matches.
```ts
type User = { name: string; age: number };
function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null && "name" in value && typeof value.name === "string";
}
const items: unknown[] = [{ name: "Ana", age: 31 }, { name: "Ben" }, { name: "Cy", age: 7 }];
for (const item of items) {
  if (isUser(item)) {
    console.log(item.name, item.age.toFixed(1));
  }
}
```
**Expected output:**
```
Ana 31.0
Cy 7.0
```
<details><summary>Hint 1</summary>Compare the type `User` with the checks in the body. One property has no check.</details>
<details><summary>Hint 2</summary>The new check has the same two-step shape as the one for `name`: the property exists, and it has the right `typeof`.</details>

## When you finish
Paste your code and output here for review.
