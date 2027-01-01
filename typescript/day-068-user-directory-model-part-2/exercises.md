# Day 68 Exercises: Contracts Build on Contracts 🧱 — Interfaces, Part 2

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** an interface can contain other interfaces and arrays, and `extends` builds a bigger interface from a smaller one without copying properties. An extended object can be used wherever its base is expected, never the other way round.

**Why it matters at work:** real data is nested (a person has an address, a company has a list of people), and many things are a special version of something else (an admin is a user). `extends` keeps one definition of the shared part, so a fix in one place fixes all of them.

## Before you start

Create `day68.ts` in your `ts-days` folder (a new file; do not copy `day67.ts`). Run it with `npx tsx day68.ts` and check types with `npx tsc --noEmit --strict day68.ts`. Today's project is the user directory again, now with addresses, tags and admins.

Copy this data. It is typed as `Directory`, which you define in the project (requirement 1). Until you do, `tsc` shows an error (`Cannot find name 'Directory'`). That is expected.

```ts
// ERROR until you define the interfaces from requirement 1
const directory: Directory = {
  company: "Acme",
  owner: "Zoe",
  users: [
    { id: 1, name: "Ana", address: { city: "Oslo", country: "Norway" }, tags: ["new", "vip"] },
    { id: 2, name: "Ben", address: { city: "Lyon", country: "France" }, tags: [] },
    { id: 3, name: "Cara", address: { city: "Oslo", country: "Norway" }, tags: ["vip"] },
  ],
  admins: [
    {
      id: 4,
      name: "Dan",
      address: { city: "Oslo", country: "Norway" },
      tags: ["staff"],
      permissions: ["read", "write", "delete"],
    },
  ],
};
```

## Today's project: User directory model, part 2

**What it does:** describes a directory of users and admins with nested interfaces, and prints a report about it.

**Requirements**
1. Define these interfaces above the data: `Address` (`city`, `country`), `User` (`readonly id: number`, `name`, `address: Address`, `tags: string[]`), `Admin` that extends `User` (adds `permissions: string[]`) and `Directory` (`company`, `owner`, `users: User[]`, `admins: Admin[]`).
   *Help:* README, "An interface can use another interface" and "`extends`: a bigger interface from a smaller one".
2. Print `Directory: <company> (owner <owner>)`.
   ```
   INPUT:  company "Acme", owner "Zoe"      OUTPUT: "Directory: Acme (owner Zoe)"
   ```
3. Write `formatUser(user: User): string` that returns `<name> from <city>, <country> [<tags joined by ", ">]`, or `[no tags]` when the list is empty. Print one line for each user.
   ```
   INPUT:  Ana, Oslo, Norway, tags ["new", "vip"]    OUTPUT: "Ana from Oslo, Norway [new, vip]"
   INPUT:  Ben, Lyon, France, tags []                OUTPUT: "Ben from Lyon, France [no tags]"
   ```
   *Help:* README, "Empty lists and joining".
4. Write `formatAdmin(admin: Admin): string` that returns `Admin ` + the `formatUser` text + ` can <permissions joined by ", ">`. Print one line for each admin.
   ```
   INPUT:  Dan, Oslo, Norway, tags ["staff"], permissions ["read", "write", "delete"]
   OUTPUT: "Admin Dan from Oslo, Norway [staff] can read, write, delete"
   ```
   *Help:* README, "A teacher can go where a person is expected, not the reverse" (an `Admin` can be passed where a `User` is expected).
5. Build one list `everyone` with the users and the admins. Print `People: <total> (<users> users, <admins> admin)`.
   ```
   INPUT:  3 users and 1 admin      OUTPUT: "People: 4 (3 users, 1 admin)"
   ```
   *Help:* README, "Lists of people, counting and totals".
6. Print `In Norway: <count>` for everyone whose country is Norway.
   ```
   INPUT:  everyone (Ana, Ben, Cara, Dan)      OUTPUT: "In Norway: 3"
   ```
   *Help:* README, "Lists of people, counting and totals".
7. Print `Admins who can delete: <names joined by ", ">`.
   ```
   INPUT:  the admins (only Dan has "delete")      OUTPUT: "Admins who can delete: Dan"
   ```
   *Help:* README, "Lists of people, counting and totals" (`filter`, `includes`, `map`).

**Expected output** (for the data above)

```
Directory: Acme (owner Zoe)
Ana from Oslo, Norway [new, vip]
Ben from Lyon, France [no tags]
Cara from Oslo, Norway [vip]
Admin Dan from Oslo, Norway [staff] can read, write, delete
People: 4 (3 users, 1 admin)
In Norway: 3
Admins who can delete: Dan
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] Remove `permissions` from Dan. `tsc` reports that `permissions` is missing. Put it back.
- [ ] Remove Dan's `"delete"` permission. The last line becomes `Admins who can delete: ` and nothing else breaks. Put it back.
- [ ] `formatUser(directory.admins[0])` compiles, because an `Admin` is a `User`.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend the directory

Add each challenge at the bottom of `day68.ts`, after the `Admins who can delete:` line, and use the same `directory` and `everyone`, except where Challenge 4 says otherwise. The output of each challenge appears after the project output.

## Challenge 1: Count the tags
**Goal:** Read an array inside each object. (README, "Lists of people, counting and totals" shows a running total.)
**Requirements:** Add up the number of tags of everyone and print `Tags in total: <total>`.
```
INPUT:  tags lengths 2, 0, 1, 1      OUTPUT: "Tags in total: 4"
```
**Expected output:**
```
Tags in total: 4
```
<details><summary>Hint 1</summary>You need a running total and a loop over `everyone`. What do you add for each person?</details>
<details><summary>Hint 2</summary>Shape: `let total = 0;` then `for (const person of everyone) { total += ...; }`.</details>

## Challenge 2: A super admin
**Goal:** Extend an interface that already extends another. (README, "Extending twice, or extending several" shows this pattern.)
**Requirements:** Define `SuperAdmin extends Admin` with `level: number`. Create `boss: SuperAdmin` with id 5, name Zoe, address Oslo, Norway, no tags, permissions `read`, `write`, `delete`, `grant` and level 3. Print `formatAdmin(boss)`, then `Level: <level>`.
```
INPUT:  boss (Zoe, Oslo, Norway, no tags, 4 permissions, level 3)
OUTPUT: "Admin Zoe from Oslo, Norway [no tags] can read, write, delete, grant"
```
**Expected output:**
```
Admin Zoe from Oslo, Norway [no tags] can read, write, delete, grant
Level: 3
```
<details><summary>Hint 1</summary>A `SuperAdmin` has all the properties of an `Admin`, so what must you change in `formatAdmin`?</details>
<details><summary>Hint 2</summary>The object needs every property from `User`, `Admin` and `SuperAdmin`: six in total: `id`, `name`, `address`, `tags`, `permissions` and `level`. Shape: `const boss: SuperAdmin = { id: 5, name: ..., address: ..., tags: ..., permissions: ..., level: ... };`.</details>

## Challenge 3 (stretch): Names by country
**Goal:** Build a dictionary of lists (Day 66) from the directory. (README, "Group names by a value (a dictionary of lists)" shows this pattern.)
**Requirements:** Write `namesByCountry(list: User[])` that returns a dictionary from country to the names of the people from that country. Call it with `everyone`. Print one line per country, `<country>: <names joined by ", ">`, in the order the countries first appear.
```
INPUT:  everyone (Ana: Norway, Ben: France, Cara: Norway, Dan: Norway)
OUTPUT: { Norway: ["Ana", "Cara", "Dan"], France: ["Ben"] }
```
**Expected output:**
```
Norway: Ana, Cara, Dan
France: Ben
```
<details><summary>Hint 1</summary>The dictionary type is `{ [country: string]: string[] }`. For each person, what must be true about the country's list before you add a name?</details>
<details><summary>Hint 2</summary>Shape: `if (result[country] === undefined) { result[country] = ...; }` then `result[country].push(...);`. Print with `Object.keys`.</details>

## Challenge 4 (mini boss, stretch): Company costs
**Goal:** Extended interfaces with nested arrays, and a function on the extended type. This challenge uses new data and its own interfaces; keep it apart from the directory code. (README, "`extends`: a bigger interface from a smaller one" and "A function on a nested interface" show these patterns.)
**Requirements:** Define `Employee` (`readonly id`, `name`, `salary`), `Manager` that extends `Employee` (adds `reports: Employee[]`) and `Company` (`name`, `managers: Manager[]`). Data: company Acme; manager Zoe (id 1, salary 7000) with reports Ana (id 2, 4000) and Ben (id 3, 3500); manager Yan (id 4, salary 6500) with report Cara (id 5, 4200). Write `teamCost(m: Manager): number`: the manager's salary plus the salaries of the reports. Print one line per manager and the total.
```
INPUT:  teamCost(Zoe)      OUTPUT: 14500    (7000 + 4000 + 3500)
INPUT:  teamCost(Yan)      OUTPUT: 10700    (6500 + 4200)
```
**Expected output:**
```
Zoe: 2 report(s), team cost 14500
Yan: 1 report(s), team cost 10700
Acme total: 25200
```
<details><summary>Hint 1</summary>The cost of a team starts with the manager's own salary. Then which people do you add?</details>
<details><summary>Hint 2</summary>Shape: `let sum = m.salary;`, then `for (const r of m.reports) { sum += ...; }` and `return sum;`. In the main program, loop over `company.managers` and keep a second total.</details>

## When you finish
Paste your `day68.ts` and its output here for review.
