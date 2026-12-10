# Day 46: Safe Input Inspector (Part 2): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program that receives a list of values of unknown kind (text, empty values, lists and objects) and prints a safe description of each one, then counts the valid people and their average age. It prints:

```
number list with 3 items, sum 6
list with 2 items, not all numbers
empty list
person Ana, age 30
object with a name (Ben) but no valid age
object without a valid name
empty
text of 4 characters
Valid people: 1
Average age: 30
```

## What you'll learn
- `Array.isArray()` and checking items
- Real object checks
- Required properties and their types

## Before you start
Create `day46.ts`. Run with `npx tsx day46.ts`.

Lines that end with `// TEMP` are test lines. Delete them in Step 5. A first line that starts with `// INSERT BEFORE:` is only a note for you: type the other lines above the line it names.

## Build it, step by step

### Step 1: The incoming values
**Type this:**
```ts
const inputs: unknown[] = [
  [1, 2, 3],
  [1, "x"],
  [],
  { name: "Ana", age: 30 },
  { name: "Ben" },
  { name: 5, age: 2 },
  null,
  "text",
];
console.log(inputs.length); // TEMP
```
**You should see:** `8`
**Why:** The list can hold anything, so its type is `unknown[]`.

### Step 2: Text and `null` first
**Type this:**
```ts
function inspect(value: unknown): string {
  if (value === null) {
    return "empty";
  }
  if (typeof value === "string") {
    return `text of ${value.length} characters`;
  }
  return "other";
}
console.log(inspect("text")); // TEMP
console.log(inspect(null)); // TEMP
```
**You should see:**
```
text of 4 characters
empty
```
**Why:** These are the checks from day 45. Later checks go above `return "other";`.

### Step 3: Lists
**Type this:**
```ts
// INSERT BEFORE: return "other";
  if (Array.isArray(value)) {
    const items: unknown[] = value;
    if (items.length === 0) {
      return "empty list";
    }
    let sum = 0;
    for (const item of items) {
      if (typeof item !== "number" || !Number.isFinite(item)) {
        return `list with ${items.length} items, not all numbers`;
      }
      sum += item;
    }
    return `number list with ${items.length} items, sum ${sum}`;
  }
```
Then add test lines at the bottom:
```ts
console.log(inspect([1, 2, 3])); // TEMP
console.log(inspect([1, "x"])); // TEMP
console.log(inspect([])); // TEMP
```
**You should see:**
```
number list with 3 items, sum 6
list with 2 items, not all numbers
empty list
```
**Why:** `const items: unknown[] = value;` keeps the items checked. A `return` inside the loop stops at the first bad item.

### Step 4: Objects
**Type this:**
```ts
// INSERT BEFORE: return "other";
  if (typeof value === "object") {
    if (!("name" in value) || typeof value.name !== "string") {
      return "object without a valid name";
    }
    if (!("age" in value) || typeof value.age !== "number" || !Number.isFinite(value.age)) {
      return `object with a name (${value.name}) but no valid age`;
    }
    return `person ${value.name}, age ${value.age}`;
  }
```
Then add test lines at the bottom:
```ts
console.log(inspect({ name: "Ana", age: 30 })); // TEMP
console.log(inspect({ name: "Ben" })); // TEMP
console.log(inspect({ name: 5, age: 2 })); // TEMP
```
**You should see:**
```
person Ana, age 30
object with a name (Ben) but no valid age
object without a valid name
```
**Why:** `null` was handled earlier, so inside `typeof value === "object"` the value is a real object. Then `in` proves the property exists and `typeof` proves its type. The `||` stops early: `value.name` is only read when `"name" in value` is true.

### Step 5: Inspect the whole list
Delete every line that ends with `// TEMP`. Then type this at the bottom:
```ts
for (const value of inputs) {
  console.log(inspect(value));
}
```
**You should see:**
```
number list with 3 items, sum 6
list with 2 items, not all numbers
empty list
person Ana, age 30
object with a name (Ben) but no valid age
object without a valid name
empty
text of 4 characters
```

### Step 6: Count the valid people
**Type this:**
```ts
let people = 0;
let ageTotal = 0;
for (const value of inputs) {
  if (typeof value === "object" && value !== null && "age" in value) {
    if (typeof value.age === "number" && "name" in value && typeof value.name === "string") {
      people++;
      ageTotal += value.age;
    }
  }
}
console.log("Valid people:", people);
console.log("Average age:", people > 0 ? ageTotal / people : "none");
```
**You should see:**
```
Valid people: 1
Average age: 30
```
**Why:** The conditions are checked in order. The `?:` prints `"none"` instead of dividing by zero.

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- Objects are checked in three steps: it is an object, the property exists, the property has the right type.
- Arrays are put into `unknown[]` and each item is checked.

## If something breaks
- **`Property 'name' does not exist on type 'object'`:** add `"name" in value` before you read it.
- **`'value' is possibly 'null'`:** `typeof x === "object"` does not exclude `null`. Check `!== null` first.
- **A list passes as numbers by mistake:** check each item with both `typeof` and `Number.isFinite`.
