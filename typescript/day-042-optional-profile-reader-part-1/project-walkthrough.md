# Day 42: Optional Profile Reader (Part 1): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program with a list of profiles. Some people have a nickname and some do not (`null`). It prints a line for each person, then looks up one person by name, and handles a name that does not exist. It prints:

```
Ana goes by Annie
Ben has no nickname
Cara goes by Cee
Found: Ben
No profile for Zed
```

## What you'll learn
- Writing `string | null`
- Guarding `null` before use
- Handling the `undefined` that `find` can return

## Before you start
Create `day42.ts`. Run with `npx tsx day42.ts`.

## Build it, step by step

### Step 1: A name for the shape
**Type this:**
```ts
type Profile = { name: string; nickname: string | null };
```
**You should see:** nothing yet.
**Why:** `type` gives a name to a type, as on day 32. `nickname` is `string | null`: a string, or `null` when the person has none.

### Step 2: The data
**Type this:**
```ts
const profiles: Profile[] = [
  { name: "Ana", nickname: "Annie" },
  { name: "Ben", nickname: null },
  { name: "Cara", nickname: "Cee" },
];
```
**You should see:** nothing yet.
**Why:** `Profile[]` is a list of profiles. Ben has `null`, which is allowed by the type.

### Step 3: A function with a guard
**Type this:**
```ts
function describe(profile: Profile): string {
  if (profile.nickname === null) {
    return `${profile.name} has no nickname`;
  }
  return `${profile.name} goes by ${profile.nickname}`;
}
```
**You should see:** nothing yet.
**Why:** After the `if` returns, TypeScript knows `profile.nickname` is a `string`. Try removing the `if` and using `profile.nickname.toUpperCase()` to see `'profile.nickname' is possibly 'null'.`, then put it back.

### Step 4: Print every profile
**Type this:**
```ts
for (const profile of profiles) {
  console.log(describe(profile));
}
```
**You should see:**
```
Ana goes by Annie
Ben has no nickname
Cara goes by Cee
```

### Step 5: Look up one person
**Type this:**
```ts
function findProfile(search: string): Profile | undefined {
  return profiles.find((p) => p.name === search);
}
```
**You should see:** nothing yet.
**Why:** `find` returns the profile, or `undefined` when nothing matches. The return type says so: `Profile | undefined`.

### Step 6: Use the result safely
**Type this:**
```ts
for (const search of ["Ben", "Zed"]) {
  const found = findProfile(search);
  if (found === undefined) {
    console.log(`No profile for ${search}`);
  } else {
    console.log(`Found: ${found.name}`);
  }
}
```
**You should see:**
```
Found: Ben
No profile for Zed
```
**Why:** Inside the `else`, `found` is a `Profile`, so `found.name` is safe. Without the check, the compiler says `'found' is possibly 'undefined'.`

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- `string | null` allows a missing value, and the compiler makes you handle it.
- Guard with `=== null` or `=== undefined` before using the value.
- `find` can return `undefined`, so check it.

## If something breaks
- **`'x' is possibly 'null'`:** add a guard before you use `x`.
- **`Type 'undefined' is not assignable to type 'Profile'`:** the return type must include `| undefined` if the function can return it.
- **A guard seems to be ignored:** the guard must come before the use, and the check must match the value (`null` or `undefined`).
