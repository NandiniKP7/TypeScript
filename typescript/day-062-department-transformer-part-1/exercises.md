# Day 62 Exercises: Name Your Shapes 🏷️ — Typed Objects, Part 1

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** a `type` alias gives a name to the **shape** of an object (which properties it has, and the type of each). You then use that name for variables, lists (`Employee[]`), function parameters and return values, so TypeScript checks every object against the shape.

**Why it matters at work:** a record like a customer or a loan appears in dozens of places. With one named type, a typo or a wrong value is caught everywhere, and when the shape changes you change it in one place.

## Before you start

Create `day62.ts` in your `ts-days` folder (a new file). Run it with `npx tsx day62.ts` and check types with `npx tsc --noEmit --strict day62.ts`.

You will write the type yourself. Here is the data to copy exactly (you add the type to it in requirements 1 and 2):

```ts
const employees = [
  { id: 1, name: "Ana", department: "Sales", salary: 4000, active: true },
  { id: 2, name: "Ben", department: "Support", salary: 3200, active: true },
  { id: 3, name: "Cara", department: "Sales", salary: 4500, active: false },
  { id: 4, name: "Dan", department: "Engineering", salary: 6000, active: true },
  { id: 5, name: "Eve", department: "Support", salary: 3400, active: true },
];
```

## Today's project: Department transformer, part 1

**What it does:** keeps staff as a typed list, prints one line per employee with a function, then counts the active employees and adds up their salaries.

**Requirements**
1. Define `type Employee` with these properties, one per line: `id` (number), `name` (string), `department` (string), `salary` (number), `active` (boolean).
   *Help:* README, "Name a shape with `type`".
2. Give the list the type `Employee[]`: `const employees: Employee[] = [ ... ]`.
   *Help:* README, "A list of typed objects" (`Pet[]` is the same idea as `Employee[]`).
3. Write `function describe(employee: Employee): string` that returns `<name> (<department>): <salary>`. Print its result for every employee, in list order.
   ```
   INPUT:  { id: 1, name: "Ana", department: "Sales", salary: 4000, active: true }
   OUTPUT: "Ana (Sales): 4000"
   INPUT:  { id: 4, name: "Dan", department: "Engineering", salary: 6000, active: true }
   OUTPUT: "Dan (Engineering): 6000"
   ```
   *Help:* README, "Typed parameters and return values".
4. Print `Active employees: <count>`, counting only employees whose `active` is true.
   ```
   INPUT:  the 5 employees (Cara is not active)     OUTPUT: Active employees: 4
   ```
   *Help:* README, "Count and add up only some of them".
5. Print `Active payroll: <sum>`, the sum of the salaries of those active employees.
   ```
   INPUT:  salaries 4000, 3200, 6000, 3400 (Cara's 4500 is left out)     OUTPUT: Active payroll: 16600
   ```
   *Help:* README, "Count and add up only some of them".

**Expected output** (for the data above)

```
Ana (Sales): 4000
Ben (Support): 3200
Cara (Sales): 4500
Dan (Engineering): 6000
Eve (Support): 3400
Active employees: 4
Active payroll: 16600
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] `npx tsc --noEmit --strict day62.ts` shows no errors.
- [ ] Change Ana's `salary: 4000` to `salary: "4000"`. TypeScript reports `Type 'string' is not assignable to type 'number'.` Change it back.
- [ ] Set Eve's `active` to `false`. The last two lines become `Active employees: 3` and `Active payroll: 13200`. Change it back.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend your report

Add each challenge **at the bottom of `day62.ts`**, after the `Active payroll:` line. Use the same `employees` list unless a challenge gives its own data. The output of each challenge appears after the project output.

## Challenge 1: Sales team
**Goal:** Use an inline annotation for a shape used once. (README, "Inline annotations: a shape written on the spot" shows this pattern.)
**Requirements:** Write `function earns(e: { name: string; salary: number }): string` returning `<name> earns <salary>`. Print its result for every employee whose department is `"Sales"` (active or not).
```
INPUT:  { name: "Ana", salary: 4000 }     OUTPUT: "Ana earns 4000"
```
**Expected output** (after `Active payroll: 16600`):
```
Ana earns 4000
Cara earns 4500
```
<details><summary>Hint 1</summary>Pick the Sales employees first, then call the function for each one. An `Employee` has more properties than the parameter asks for, and that is accepted.</details>
<details><summary>Hint 2</summary>Shape: `const sales = employees.filter((e) => e.department === ...);` then `for (const e of sales) { console.log(earns(...)); }`.</details>

## Challenge 2: Highest paid
**Goal:** Find the object with the largest property in a typed list. (README, "Find the biggest in a typed list" shows this pattern.)
**Requirements:** Among the **active** employees, print the one with the highest salary as `Highest paid: <name> (<salary>)`.
```
INPUT:  active salaries 4000, 3200, 6000, 3400     OUTPUT: Highest paid: Dan (6000)
```
**Expected output** (after the Challenge 1 lines):
```
Highest paid: Dan (6000)
```
<details><summary>Hint 1</summary>Keep the whole best-so-far employee, not only a number. Do not use the name `top`: it clashes with a name from the browser types.</details>
<details><summary>Hint 2</summary>Shape: `const activeStaff = employees.filter(...);` then `let highest: Employee = activeStaff[0];`, and inside a loop `if (e.salary > highest.salary) { highest = e; }`.</details>

## Challenge 3 (stretch): Unread books
**Goal:** Create your own type alias and an array of it. This challenge uses its own data. (README, "Name a shape with `type`" and "Count and add up only some of them" show this pattern.)
**Requirements:** Define `type Book = { title: string; pages: number; read: boolean }`, one property per line. Make a `Book[]` with Dune (412 pages, read), Emma (320, not read), Ulysses (730, not read). Print `Unread books: <count>` and `Pages to go: <total pages of the unread books>`.
```
INPUT:  Dune 412 read, Emma 320 not read, Ulysses 730 not read
OUTPUT: Unread books: 2
        Pages to go: 1050
```
**Expected output** (after the Challenge 2 line):
```
Unread books: 2
Pages to go: 1050
```
<details><summary>Hint 1</summary>You need two counters that start at 0 and a check on the `read` flag inside the loop.</details>
<details><summary>Hint 2</summary>Shape: `if (!book.read) { unread += 1; pages += ...; }`.</details>

## Challenge 4 (mini boss, stretch): Open courses
**Goal:** Combine `filter`, `map` and a loop on typed data. This challenge uses its own data. (README, "Turn a list of objects into text" shows these patterns.)
**Requirements:** Define `type Course = { code: string; credits: number; open: boolean }`, one property per line. Data (code, credits, open): CS101 4 open, MA201 3 closed, PH110 5 open, EN105 2 open. Write `function summary(c: Course): string` returning text like `CS101 (4 credits)`. Print the summaries of the open courses on one line separated by `, `, then `Open credits: <total credits of the open courses>`.
```
INPUT:  { code: "CS101", credits: 4, open: true }     OUTPUT: "CS101 (4 credits)"
```
**Expected output** (after the Challenge 3 lines):
```
CS101 (4 credits), PH110 (5 credits), EN105 (2 credits)
Open credits: 11
```
<details><summary>Hint 1</summary>`filter` the open courses first, then `map(summary)`. What turns a list of strings into one string?</details>
<details><summary>Hint 2</summary>Shape: `const openCourses = courses.filter(...);` then `console.log(openCourses.map(summary).join(...));`. (Do not name the variable `open`: that name already exists in the browser type definitions.)</details>
<details><summary>Hint 3</summary>Add up the credits with a loop over the filtered list, starting from `let credits = 0;`.</details>

## When you finish
Paste your `day62.ts` and its output here for review.
