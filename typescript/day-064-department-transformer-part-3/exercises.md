# Day 64 Exercises: From One Shape to Another 🔄 — Typed Objects, Part 3

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** many programs take a list of one shape and produce a list of another shape. You write both types in the function signature, copy objects with one property changed (`{ ...obj, key: value }`), group objects into summaries, and sort the result.

**Why it matters at work:** data from a database is rarely in the shape a screen or a report needs. Turning "a list of records" into "a list of summaries" is one of the most common jobs in real programs.

## Before you start

Create `day64.ts` in your `ts-days` folder (a new file). It uses the employees from Day 62 again, so the data is given in full. Run it with `npx tsx day64.ts` and check types with `npx tsc --noEmit --strict day64.ts`.

Start your file with these types and this data. Copy it exactly:

```ts
type Employee = {
  id: number;
  name: string;
  department: string;
  salary: number;
  active: boolean;
};

type DepartmentSummary = {
  department: string;
  headcount: number;
  payroll: number;
  names: string[];
};

const employees: Employee[] = [
  { id: 1, name: "Ana", department: "Sales", salary: 4000, active: true },
  { id: 2, name: "Ben", department: "Support", salary: 3200, active: true },
  { id: 3, name: "Cara", department: "Sales", salary: 4500, active: false },
  { id: 4, name: "Dan", department: "Engineering", salary: 6000, active: true },
  { id: 5, name: "Eve", department: "Support", salary: 3400, active: true },
];
```

## Today's project: Department transformer, part 3

**What it does:** turns the list of employees into one summary per department, sorted by payroll.

**Requirements**
1. Write `function summarize(list: Employee[]): DepartmentSummary[]`. It returns one `DepartmentSummary` per department, in the order the departments first appear in `list`. `headcount` is the number of employees, `payroll` the sum of their salaries, `names` their names in list order.
   ```
   INPUT:  [Ana Sales 4000, Ben Support 3200, Eve Support 3400]
   OUTPUT: [ { department: "Sales", headcount: 1, payroll: 4000, names: ["Ana"] },
             { department: "Support", headcount: 2, payroll: 6600, names: ["Ben", "Eve"] } ]
   ```
   *Help:* README, "Group objects into summaries" (the `summarize` function with `find`).
2. Count **only active employees**: pass `summarize` a list that has the inactive ones removed.
   ```
   INPUT:  the 5 employees     OUTPUT: summarize receives 4 employees (Cara is removed)
   ```
   *Help:* README, "Build it as a pipeline" (step 1 is a `filter`).
3. Sort the summaries by `payroll`, largest first. Sort a copy.
   ```
   INPUT:  payrolls Sales 4000, Support 6600, Engineering 6000
   OUTPUT: Support 6600, Engineering 6000, Sales 4000
   ```
   *Help:* README, "Sort the result: sort a copy".
4. Print one line per summary: `<department>: headcount <n>, payroll <sum>, average <payroll / headcount> (<names joined with ", ">)`.
   ```
   INPUT:  { department: "Support", headcount: 2, payroll: 6600, names: ["Ben", "Eve"] }
   OUTPUT: "Support: headcount 2, payroll 6600, average 3300 (Ben, Eve)"
   ```
   *Help:* README, "Sort the result: sort a copy" (it prints one line per summary).
5. Print `Largest payroll: <department>` for the first summary after sorting.
   ```
   INPUT:  the sorted summaries     OUTPUT: Largest payroll: Support
   ```
   *Help:* README, "Sort the result: sort a copy" and "Build it as a pipeline".

**Expected output** (for the data above)

```
Support: headcount 2, payroll 6600, average 3300 (Ben, Eve)
Engineering: headcount 1, payroll 6000, average 6000 (Dan)
Sales: headcount 1, payroll 4000, average 4000 (Ana)
Largest payroll: Support
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] Sales shows payroll 4000, not 8500 (Cara is not active).
- [ ] `npx tsc --noEmit --strict day64.ts` shows no errors.
- [ ] Set Cara's `active` to `true`. Sales becomes `headcount 2, payroll 8500, average 4250 (Ana, Cara)` and is now the first line of the report, above Support. Change it back.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend your report

Add each challenge **at the bottom of `day64.ts`**, after the `Largest payroll:` line. Use the same `employees` list unless a challenge gives its own data. The output of each challenge appears after the project output.

## Challenge 1: Badges
**Goal:** Transform a typed list into a list of a different type. (README, "A transformation has an input type and an output type" shows this pattern.)
**Requirements:** Define `type Badge = { text: string; highEarner: boolean }`. Write `toBadges(list: Employee[]): Badge[]`. `text` is `<name> - <department>`, and `highEarner` is true when the salary is 4500 or more. Call it with **all** five employees and print `<text> <highEarner>` for each badge.
```
INPUT:  { id: 3, name: "Cara", department: "Sales", salary: 4500, active: false }
OUTPUT: { text: "Cara - Sales", highEarner: true }   printed as: Cara - Sales true
```
**Expected output** (after `Largest payroll: Support`):
```
Ana - Sales false
Ben - Support false
Cara - Sales true
Dan - Engineering true
Eve - Support false
```
<details><summary>Hint 1</summary>Use `list.map(...)`. Your function returns a new object each time. Remember the parentheses around an object literal.</details>
<details><summary>Hint 2</summary>Shape: `list.map((e) => ({ text: ..., highEarner: ... >= 4500 }))`. Then loop and print with `console.log(b.text, b.highEarner)`, which puts one space between the two.</details>

## Challenge 2: Raise
**Goal:** Copy objects with one property changed. (README, "Copy an object and change one property" shows this pattern.)
**Requirements:** Make a new array `raised` where every employee has a salary 200 higher, using the object spread. The original `employees` must not change. Print `<name>: <old salary> -> <new salary>` for each employee.
```
INPUT:  { id: 1, name: "Ana", ..., salary: 4000 }
OUTPUT: "Ana: 4000 -> 4200"
```
**Expected output** (after the Challenge 1 lines):
```
Ana: 4000 -> 4200
Ben: 3200 -> 3400
Cara: 4500 -> 4700
Dan: 6000 -> 6200
Eve: 3400 -> 3600
```
<details><summary>Hint 1</summary>`map` builds a new array, and an object spread copies an object and lets you change one property.</details>
<details><summary>Hint 2</summary>Shape: `const raised: Employee[] = employees.map((e) => ({ ...e, salary: ... }));` then `for (let i = 0; i < employees.length; i++) { ... employees[i] ... raised[i] ... }`.</details>

## Challenge 3 (stretch): Cities by country
**Goal:** Group objects. This challenge uses its own data. (README, "Group objects into summaries" shows this pattern.)
**Requirements:** Define `type Visit = { country: string; city: string }` and `type CountryList = { country: string; cities: string[] }`. Group these visits (country/city) into a `CountryList[]`: Norway/Oslo, France/Paris, Norway/Bergen, France/Lyon, Spain/Madrid, Norway/Tromso. Print one line per country as `<country>: <cities joined with ", ">`, in the order the countries first appear.
```
INPUT:  Norway/Oslo, France/Paris, Norway/Bergen
OUTPUT: [ { country: "Norway", cities: ["Oslo", "Bergen"] }, { country: "France", cities: ["Paris"] } ]
```
**Expected output** (after the Challenge 2 lines):
```
Norway: Oslo, Bergen, Tromso
France: Paris, Lyon
Spain: Madrid
```
<details><summary>Hint 1</summary>For each visit, look for the list of its country. What does `find` give you when there is none?</details>
<details><summary>Hint 2</summary>Shape: `const found: CountryList | undefined = lists.find(...);` then `if (found === undefined) { lists.push({ country: ..., cities: [...] }); } else { found.cities.push(...); }`.</details>

## Challenge 4 (mini boss, stretch): Sales reps
**Goal:** Filter, group, sort, with typed steps. This challenge uses its own data. (README, "Build it as a pipeline" shows the pipeline.)
**Requirements:** Define `type Sale = { rep: string; region: string; amount: number; refunded: boolean }` and `type RepTotal = { rep: string; total: number; count: number }`. Data (rep, region, amount, refunded): Ana North 100 no, Ben South 250 no, Ana North 300 yes, Cara North 80 no, Ben South 50 no, Ana North 120 no. Ignore refunded sales. Build a `RepTotal[]` with each rep's total amount and number of sales, sort it by total, largest first, and print `<rep>: <total> from <count> sale(s)` for each. Then print `Top rep: <rep>`.
```
INPUT:  Ana's sales without the refund: 100 and 120
OUTPUT: { rep: "Ana", total: 220, count: 2 }   printed as: Ana: 220 from 2 sale(s)
```
**Expected output** (after the Challenge 3 lines):
```
Ben: 300 from 2 sale(s)
Ana: 220 from 2 sale(s)
Cara: 80 from 1 sale(s)
Top rep: Ben
```
<details><summary>Hint 1</summary>Three steps: remove the refunded sales, group the rest by rep, then sort. Which step comes first?</details>
<details><summary>Hint 2</summary>The grouping is the same idea as Challenge 3, but it updates numbers: `found.total += ...` and `found.count += 1`.</details>
<details><summary>Hint 3</summary>Shape: `[...totals].sort((a, b) => b.total - a.total)` sorts largest first.</details>

## When you finish
Paste your `day64.ts` and its output here for review.
