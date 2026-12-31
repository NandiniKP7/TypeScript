# Day 67 Exercises: The Contract 📝 — Interfaces, Part 1

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** an `interface` names the shape of an object. You also learn optional properties (`note?: string`, which may be `undefined`), `readonly` properties that can never change, and how to use an interface for parameters, return values and lists.

**Why it matters at work:** real records have fields that are sometimes missing (a phone number) and fields that must never change (an id). The interface is the written contract for both, and the compiler enforces it, so whole classes of bugs never reach production.

## Before you start

Create `day67.ts` in your `ts-days` folder. Run it with `npx tsx day67.ts` and check types with `npx tsc --noEmit --strict day67.ts`.

Start your file with this data. Copy it exactly. It has no type yet: giving it one is part of the project.

```ts
const users = [
  { id: 1, name: "Ana", email: "ana@corp.com", phone: "555-0101", active: true },
  { id: 2, name: "Ben", email: "ben@corp.com", active: true },
  { id: 3, name: "Cara", email: "cara@corp.com", phone: "555-0103", active: false },
  { id: 4, name: "Dan", email: "dan@corp.com", active: true },
];
```

## Today's project: User directory model, part 1

**What it does:** describes the users with an interface, prints them, counts some of them, and looks one up to give it a phone.

**Requirements**
1. Define `interface User` with `readonly id: number`, `name: string`, `email: string`, optional `phone?: string` and `active: boolean`. Change the data to `const users: User[] = [ ... ]` (same items).
   *Help:* README, "An interface names an object shape", "Optional properties with `?`" and "Read-only properties".
2. Write `formatUser(user: User): string`. It returns `#<id> <name> <<email>> <phone>`, for example `#1 Ana <ana@corp.com> 555-0101`. If the user has no phone, the last part is `no phone`.
   ```
   INPUT:  { id: 1, name: "Ana", email: "ana@corp.com", phone: "555-0101", active: true }
   OUTPUT: "#1 Ana <ana@corp.com> 555-0101"
   INPUT:  { id: 2, name: "Ben", email: "ben@corp.com", active: true }
   OUTPUT: "#2 Ben <ben@corp.com> no phone"
   ```
   *Help:* README, "Using an optional property safely" and "Interfaces as parameter and return types".
3. Print `formatUser` for every user, one per line.
4. Write `activeUsers(list: User[]): User[]` and print `Active: <count>` using it.
   ```
   INPUT:  the four users      OUTPUT: a list with Ana, Ben and Dan, so "Active: 3"
   ```
   *Help:* README, "Lists of interfaces: filter, count and add" (`filter`).
5. Count the users that have a phone with a loop and print `With a phone: <count>`.
   ```
   INPUT:  the four users      OUTPUT: "With a phone: 2"   (Ana and Cara)
   ```
   *Help:* README, "Lists of interfaces: filter, count and add".
6. Write `findById(list: User[], id: number): User | undefined`. Find user 2, give that user the phone `"555-0102"` and print their `formatUser` line.
   ```
   INPUT:  findById(users, 2)    OUTPUT: the Ben user
   INPUT:  findById(users, 9)    OUTPUT: undefined
   ```
   *Help:* README, "Find one, and handle 'not found'".
7. Print `Found 9: <true or false>` that says whether `findById(users, 9)` found a user.
   ```
   INPUT:  findById(users, 9) !== undefined    OUTPUT: "Found 9: false"
   ```
   *Help:* README, "Find one, and handle 'not found'".

**Expected output** (for the data above)

```
#1 Ana <ana@corp.com> 555-0101
#2 Ben <ben@corp.com> no phone
#3 Cara <cara@corp.com> 555-0103
#4 Dan <dan@corp.com> no phone
Active: 3
With a phone: 2
#2 Ben <ben@corp.com> 555-0102
Found 9: false
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] Write `users[0].id = 9;` temporarily. `tsc` reports `Cannot assign to 'id' because it is a read-only property.` Remove the line again.
- [ ] Change Dan's `active` to `false`. The output now says `Active: 2`. Change it back.
- [ ] `tsc` shows no errors and you never use `any`.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend the directory

Add each challenge at the bottom of `day67.ts`, after the `Found 9:` line, and use the same `users` list. The output of each challenge appears after the project output.

## Challenge 1: Inactive users
**Goal:** Collect names with a condition. (README, "Lists of interfaces: filter, count and add" shows this pattern.)
**Requirements:** Print `Inactive: <names>`, with the names of the users who are not active, separated by `, `.
```
INPUT:  the four users      OUTPUT: "Inactive: Cara"
```
**Expected output:**
```
Inactive: Cara
```
<details><summary>Hint 1</summary>Make an empty list of names. For each user, when should you add the name?</details>
<details><summary>Hint 2</summary>Shape: `const inactiveNames: string[] = [];` then `if (!user.active) { inactiveNames.push(...); }` inside a loop. Join with `.join(", ")`.</details>

## Challenge 2: Optional nickname
**Goal:** Add a second optional property. (README, "Optional properties with `?`" and "A second optional property" show this pattern.)
**Requirements:** Add `nickname?: string` to `User` and give Cara the nickname `"CC"`. Write `displayName(user: User): string` that returns `<name> (<nickname>)` when there is a nickname, otherwise just the name. Print it for every user.
```
INPUT:  { name: "Cara", nickname: "CC", ... }    OUTPUT: "Cara (CC)"
INPUT:  { name: "Ana", ... }                      OUTPUT: "Ana"
```
**Expected output:**
```
Ana
Ben
Cara (CC)
Dan
```
<details><summary>Hint 1</summary>The nickname is `string | undefined`. What must you do before you use it?</details>
<details><summary>Hint 2</summary>Shape: `if (user.nickname !== ...) { return ...; }` then `return user.name;`.</details>

## Challenge 3 (stretch): Make a user
**Goal:** Return an interface from a function. (README, "Interfaces as parameter and return types" shows this pattern.)
**Requirements:** Write `makeUser(id: number, name: string): User`. The email is the name in lower case followed by `@corp.com`, `active` is `true`, and there is no phone. Add `makeUser(5, "Eve")` to `users`. Print her `formatUser` line, then `Users: <count>`.
```
INPUT:  makeUser(5, "Eve")
OUTPUT: { id: 5, name: "Eve", email: "eve@corp.com", active: true }
```
**Expected output:**
```
#5 Eve <eve@corp.com> no phone
Users: 5
```
<details><summary>Hint 1</summary>The function builds one object from its two parameters. Which property needs a calculation?</details>
<details><summary>Hint 2</summary>Shape: `return { id: id, name: name, email: ... + "@corp.com", active: true };`. A string has a `toLowerCase()` method. `users.push(...)` adds to the list.</details>

## Challenge 4 (mini boss, stretch): Deactivate
**Goal:** Use `findById` and report success. (README, "Find one, and handle 'not found'" shows this pattern.)
**Requirements:** Write `deactivate(list: User[], id: number): boolean`. It sets `active` to `false` for that user and returns `true`, or returns `false` if there is no such user. Print `Deactivated 1: <result>` and `Deactivated 9: <result>`. Then print `Active now: <count> (<names>)` with the names of the active users joined by `, `. Use `users` as it is after Challenge 3.
```
INPUT:  deactivate(users, 1)    OUTPUT: true    (Ana is now inactive)
INPUT:  deactivate(users, 9)    OUTPUT: false   (no such user)
```
**Expected output:**
```
Deactivated 1: true
Deactivated 9: false
Active now: 3 (Ben, Dan, Eve)
```
<details><summary>Hint 1</summary>`findById` already does the search. What do you return for each of its two possible results?</details>
<details><summary>Hint 2</summary>Shape: `const found = findById(list, id);` then `if (found === undefined) { return false; }`, then change `found.active` and return `true`.</details>

## When you finish
Paste your `day67.ts` and its output here for review.
