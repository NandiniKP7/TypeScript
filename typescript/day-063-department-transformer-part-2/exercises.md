# Day 63 Exercises: Shapes Inside Shapes 🗂️ — Typed Objects, Part 2

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** a type can use other types. A property can hold another named shape (`contact: Contact`) or a list (`skills: string[]`), and TypeScript checks every level. You also learn to read the three common errors: a property is missing, has the wrong type, or has the wrong name.

**Why it matters at work:** real records are layered (a loan has a borrower, a borrower has an address). If your types match the layers, the compiler checks the whole record. When something is wrong, the error tells you exactly which property and which level.

## Before you start

Create `day63.ts` in your `ts-days` folder (a new file). It has the same idea as Day 62 (employees with a type), but each employee now has a nested contact and a list of skills. Run it with `npx tsx day63.ts` and check types with `npx tsc --noEmit --strict day63.ts`.

The data to copy exactly (you write the types in requirement 1):

```ts
const employees = [
  { id: 1, name: "Ana", department: "Sales", contact: { email: "ana@corp.com", city: "Oslo" }, skills: ["excel", "negotiation"] },
  { id: 2, name: "Ben", department: "Support", contact: { email: "ben@corp.com", city: "Bergen" }, skills: ["empathy"] },
  { id: 3, name: "Cara", department: "Sales", contact: { email: "cara@corp.com", city: "Oslo" }, skills: ["excel", "sql", "crm"] },
  { id: 4, name: "Dan", department: "Engineering", contact: { email: "dan@corp.com", city: "Trondheim" }, skills: ["typescript", "sql", "testing", "git"] },
];
```

## Today's project: Department transformer, part 2

**What it does:** prints one card line per employee with a function, counts the people in Oslo and finds the person with the most skills.

**Requirements**
1. Define `type Contact = { email: string; city: string }`. Define `type Employee` with `id` (number), `name` (string), `department` (string), `contact` (a `Contact`) and `skills` (an array of strings). Define `Contact` first. Write each type with one property per line.
   *Help:* README, "A type that uses another type".
2. Type the list as `const employees: Employee[] = [ ... ]`.
3. Write `function card(employee: Employee): string` returning text like `Ana <ana@corp.com> from Oslo | skills: excel, negotiation` (the email is written between `<` and `>`). Print the card of every employee.
   ```
   INPUT:  Ben, contact { email: "ben@corp.com", city: "Bergen" }, skills ["empathy"]
   OUTPUT: "Ben <ben@corp.com> from Bergen | skills: empathy"
   INPUT:  Cara, contact { email: "cara@corp.com", city: "Oslo" }, skills ["excel", "sql", "crm"]
   OUTPUT: "Cara <cara@corp.com> from Oslo | skills: excel, sql, crm"
   ```
   *Help:* README, "Functions and lists with nested types" (`card` for books is the same idea).
4. Print `People in Oslo: <count>`.
   ```
   INPUT:  the 4 employees (cities Oslo, Bergen, Oslo, Trondheim)     OUTPUT: People in Oslo: 2
   ```
   *Help:* README, "Filter on a nested property, then make text".
5. Print `Most skills: <name> (<number of skills>)` for the employee with the longest `skills` list.
   ```
   INPUT:  skills lengths 2, 1, 3, 4     OUTPUT: Most skills: Dan (4)
   ```
   *Help:* README, "Find the biggest, using a function to compare" (keep the whole object).

**Expected output** (for the data above)

```
Ana <ana@corp.com> from Oslo | skills: excel, negotiation
Ben <ben@corp.com> from Bergen | skills: empathy
Cara <cara@corp.com> from Oslo | skills: excel, sql, crm
Dan <dan@corp.com> from Trondheim | skills: typescript, sql, testing, git
People in Oslo: 2
Most skills: Dan (4)
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] `npx tsc --noEmit --strict day63.ts` shows no errors.
- [ ] Remove `, city: "Bergen"` from Ben's contact. TypeScript reports `Property 'city' is missing in type '{ email: string; }' but required in type 'Contact'.` Put it back.
- [ ] Add a fifth employee with `city: "Oslo"`. The Oslo count becomes 3 without any other change.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend your report

Add each challenge **at the bottom of `day63.ts`**, after the `Most skills:` line. Use the same `employees` list unless a challenge gives its own data. The output of each challenge appears after the project output.

## Challenge 1: Sales team
**Goal:** Filter on a property, then turn the result into text. (README, "Filter on a nested property, then make text" shows the pieces.)
**Requirements:** Print `Sales: <names of the employees in the Sales department, separated by ", ">`.
```
INPUT:  the 4 employees (Ana and Cara are in Sales)     OUTPUT: Sales: Ana, Cara
```
**Expected output** (after `Most skills: Dan (4)`):
```
Sales: Ana, Cara
```
<details><summary>Hint 1</summary>Pick the Sales employees, then collect only their names. Which two list methods do that?</details>
<details><summary>Hint 2</summary>Shape: `employees.filter(...)`, then `.map((e) => ...)`, then `.join(...)`.</details>

## Challenge 2: Skill count
**Goal:** Read a typed list inside each object. (README, "Count and average a list inside each object" shows this pattern.)
**Requirements:** Print `Total skills: <sum of all skills lists lengths>` and `Average skills: <total divided by the number of employees>`.
```
INPUT:  skills lengths 2, 1, 3, 4     OUTPUT: Total skills: 10
                                              Average skills: 2.5
```
**Expected output** (after the Challenge 1 line):
```
Total skills: 10
Average skills: 2.5
```
<details><summary>Hint 1</summary>Add the length of each employee's `skills` list to a running total that starts at 0.</details>
<details><summary>Hint 2</summary>Shape: `let total = 0;`, then in a loop `total += ...;`, then print `total / employees.length`.</details>

## Challenge 3 (stretch): Boxes
**Goal:** A function with a nested type parameter. This challenge uses its own data. (README, "Find the biggest, using a function to compare" shows this pattern with books.)
**Requirements:** Define `type Dimensions = { width: number; height: number }` and `type Box = { label: string; size: Dimensions }`. Write `function area(b: Box): number`. Data (label, width x height): small 2 x 3, large 10 x 4, tall 3 x 9. Print `<label>: <area>` for each box, then `Biggest: <label>` for the box with the biggest area.
```
INPUT:  { label: "large", size: { width: 10, height: 4 } }     OUTPUT: area = 40
INPUT:  { label: "tall", size: { width: 3, height: 9 } }       OUTPUT: area = 27
```
**Expected output** (after the Challenge 2 lines):
```
small: 6
large: 40
tall: 27
Biggest: large
```
<details><summary>Hint 1</summary>The width and height are inside the nested `size` object. What do you multiply?</details>
<details><summary>Hint 2</summary>Shape: `return b.size.... * b.size....;`. Keep the whole box in `let biggest: Box = boxes[0];` and compare `area(b) > area(biggest)`.</details>

## Challenge 4 (mini boss, stretch): Orders by city
**Goal:** Three types, nested data, filter, total. This challenge uses its own data. (README, "Three layers: a list inside an object, with an owner" shows this pattern with playlists.)
**Requirements:** Define `Item` (name, price, quantity), `Customer` (name, city) and `Order` (id, customer, items). Write `orderTotal(o: Order): number`. Data: order 1 for Ana of Oslo (Pen 2 x 5, Lamp 20 x 1), order 2 for Ben of Bergen (Desk 90 x 1), order 3 for Cara of Oslo (Pen 2 x 20). Print `Order <id> for <name>: <total>` for each order, then `Oslo total: <sum of the totals of the Oslo orders>`.
```
INPUT:  order 1 (Pen 2 x 5, Lamp 20 x 1)     OUTPUT: orderTotal = 10 + 20 = 30
INPUT:  order 3 (Pen 2 x 20)                 OUTPUT: orderTotal = 40
```
**Expected output** (after the Challenge 3 lines):
```
Order 1 for Ana: 30
Order 2 for Ben: 90
Order 3 for Cara: 40
Oslo total: 70
```
<details><summary>Hint 1</summary>Define `Item` and `Customer` before `Order`. Define the small types first so the file reads top to bottom.</details>
<details><summary>Hint 2</summary>Shape: `function orderTotal(o: Order): number { let total = 0; for (const item of o.items) { total += ...; } return total; }`.</details>
<details><summary>Hint 3</summary>Pick the Oslo orders with `filter` on `o.customer.city`, then add up `orderTotal(o)` for each one in a loop.</details>

## When you finish
Paste your `day63.ts` and its output here for review.
