# Day 43: Optional Profile Reader (Part 2): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program with profiles where `age` and `address` may be missing. It prints one line per person using defaults for missing values, then the number of known ages, the average known age, and the list of known cities. It prints:

```
Ana, age 30, city Paris
Ben, age unknown, city Rome
Cara, age 25, city unknown
Dan, age unknown, city unknown
Known ages: 2
Average age: 27.5
Cities: Paris, Rome
```

## What you'll learn
- Optional properties with `?`
- `?.` and `??`
- Guarding before using a possibly-missing value

## Before you start
Create `day43.ts`. Run with `npx tsx day43.ts`.

## Build it, step by step

### Step 1: The shape with optional parts
**Type this:**
```ts
type Profile = {
  name: string;
  age?: number;
  address?: { city: string };
};
```
**You should see:** nothing yet.
**Why:** `age` and `address` may be missing. `address`, when present, holds a `city`.

### Step 2: The data
**Type this:**
```ts
const profiles: Profile[] = [
  { name: "Ana", age: 30, address: { city: "Paris" } },
  { name: "Ben", address: { city: "Rome" } },
  { name: "Cara", age: 25 },
  { name: "Dan" },
];
```
**You should see:** nothing yet.
**Why:** Each person leaves out something different.

### Step 3: One line per person
**Type this:**
```ts
for (const p of profiles) {
  const age = p.age ?? "unknown";
  const city = p.address?.city ?? "unknown";
  console.log(`${p.name}, age ${age}, city ${city}`);
}
```
**You should see:**
```
Ana, age 30, city Paris
Ben, age unknown, city Rome
Cara, age 25, city unknown
Dan, age unknown, city unknown
```
**Why:** `p.address?.city` is `undefined` when there is no address. `??` then supplies `"unknown"`. Try replacing `?.` with `.` to see the compile error, then put it back.

### Step 4: Count and add the known ages
**Type this:**
```ts
let known = 0;
let ageTotal = 0;
for (const p of profiles) {
  if (p.age !== undefined) {
    known++;
    ageTotal += p.age;
  }
}
console.log("Known ages:", known);
```
**You should see:** `Known ages: 2`
**Why:** The guard narrows `p.age` to `number`, so `ageTotal += p.age` is allowed.

### Step 5: The average, only if there is data
**Type this:**
```ts
if (known > 0) {
  console.log("Average age:", ageTotal / known);
} else {
  console.log("Average age: none");
}
```
**You should see:** `Average age: 27.5`
**Why:** Dividing by `0` gives `NaN`. This check avoids it.

### Step 6: Collect the known cities
**Type this:**
```ts
const cities: string[] = [];
for (const p of profiles) {
  const city = p.address?.city;
  if (city !== undefined) {
    cities.push(city);
  }
}
console.log("Cities:", cities.join(", "));
```
**You should see:** `Cities: Paris, Rome`
**Why:** `city` is `string | undefined`. After the guard it is a `string`, which `cities.push` needs.

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `?` makes a property optional. `?.` reads safely. `??` gives a default.
- Guard with `!== undefined` before using the value as its real type.

## If something breaks
- **`'p.address' is possibly 'undefined'`:** use `p.address?.city` instead of `p.address.city`.
- **`Argument of type 'string | undefined' is not assignable to parameter of type 'string'`:** guard the value before `push`.
- **`NaN` printed:** you divided by zero. Check the count before dividing.
