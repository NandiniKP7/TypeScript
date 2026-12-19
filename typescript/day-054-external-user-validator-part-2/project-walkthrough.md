# Day 54: External User Validator (Part 2): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program with ten unknown values. A `User` guard decides which are valid. The program prints one line per value, then the counts, the names, the number of adults and the average age. It prints:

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

## Build it step by step

### Step 1: The type and the data
**Type this:**
```ts
type User = { name: string; age: number };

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
**You should see:** nothing yet.
**Why:** The data comes from outside, so the list is `unknown[]`. `User` is the shape we want to trust.

### Step 2: Three small guards
**Type this:**
```ts
function isObject(value: unknown): value is object {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isAge(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 120;
}
```
**You should see:** nothing yet.
**Why:** Each guard checks one rule. `isAge` is a number guard with extra business rules.

### Step 3: The user guard
**Type this:**
```ts
function isUser(value: unknown): value is User {
  return (
    isObject(value) &&
    "name" in value && isNonEmptyString(value.name) &&
    "age" in value && isAge(value.age)
  );
}
```
**You should see:** nothing yet.
**Why:** One check per property: it exists, and it passes its guard. The order matters, because `&&` stops at the first `false`.

### Step 4: One line per value
**Type this:**
```ts
for (let i = 0; i < incoming.length; i++) {
  const item = incoming[i];
  if (isUser(item)) {
    console.log(`#${i + 1} valid: ${item.name} (${item.age})`);
  } else {
    console.log(`#${i + 1} rejected`);
  }
}
```
**You should see:** the ten lines from the top of this page.
**Why:** Inside the `if`, `item` is a `User`, so `item.name` and `item.age` are allowed. The index `i` starts at 0, so the line number is `i + 1`.

### Step 5: Keep the valid users
**Type this:**
```ts
const users: User[] = incoming.filter(isUser);
console.log("Valid:", users.length, "Rejected:", incoming.length - users.length);
console.log("Names:", users.map((u) => u.name).join(", "));
```
**You should see:**
```
Valid: 3 Rejected: 7
Names: Ana, Eve, Gus
```
**Why:** `filter` with a guard gives a `User[]`, so `u.name` is safe.

### Step 6: Adults and average age
**Type this:**
```ts
let adults = 0;
let ageSum = 0;
for (const user of users) {
  if (user.age >= 18) {
    adults++;
  }
  ageSum += user.age;
}
console.log("Adults:", adults);
console.log("Average age:", (ageSum / users.length).toFixed(1));
```
**You should see:**
```
Adults: 2
Average age: 19.7
```
**Why:** (31 + 28 + 0) / 3 is 19.666..., and `toFixed(1)` rounds it to `19.7`.

## Check yourself
Run `npx tsx day54.ts` and compare. Then run `npx tsc --noEmit --strict day54.ts`. There should be no errors.

## Recap
- `isObject` is the first check in every object guard.
- `isUser` checks every property of `User`, using smaller guards.
- `filter(isUser)` gives a trusted `User[]`.

## If something breaks
- **`Property 'name' does not exist on type 'object'.`:** you read `value.name` before `"name" in value`. Check with `in` first.
- **A bad value is accepted:** one property check is missing in the guard. Compare the guard with the `User` type, property by property.
- **`Type 'unknown[]' is not assignable to type 'User[]'`:** the guard's return type is `boolean`. Change it to `value is User`.
