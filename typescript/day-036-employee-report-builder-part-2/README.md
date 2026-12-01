# Day 36: Function Contracts, Part 2: Summaries and Safe Calls

**Project today:** Employee Report Builder, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Turning an array of objects into a typed summary object
- Returning typed arrays from functions
- Chaining typed functions together
- How the compiler protects you from bad calls

Create `day36.ts` and run it with `npx tsx day36.ts`.

All examples below use these types and this data from yesterday:

```ts
type Employee = { name: string; department: string; salary: number };

const team: Employee[] = [
  { name: "Ana", department: "Engineering", salary: 5000 },
  { name: "Ben", department: "Sales", salary: 4000 },
  { name: "Cara", department: "Engineering", salary: 6000 },
];
```

---

**1. An array in, a summary object out**

A **summary** is a small object that describes a whole list. Give it its own type, then make a function that reads an array and returns it.

```ts
type DepartmentSummary = { department: string; headcount: number; totalSalary: number };

function summarize(employees: Employee[], department: string): DepartmentSummary {
  let headcount = 0;
  let totalSalary = 0;
  for (const employee of employees) {
    if (employee.department === department) {
      headcount++;
      totalSalary += employee.salary;
    }
  }
  return { department: department, headcount: headcount, totalSalary: totalSalary };
}

const summary = summarize(team, "Engineering");
console.log(summary.headcount, summary.totalSalary);   // 2 11000
```

Read it piece by piece:
- Input contract: an `Employee[]` and a `string`.
- Output contract: a `DepartmentSummary`, with exactly three properties.
- The loop only counts employees in the chosen department.

---

**2. Returning a typed array**

A function can return a filtered list of objects. Start with an empty typed array, add matches, return it.

```ts
function employeesIn(employees: Employee[], department: string): Employee[] {
  const result: Employee[] = [];
  for (const employee of employees) {
    if (employee.department === department) {
      result.push(employee);
    }
  }
  return result;
}

console.log(employeesIn(team, "Engineering").length);   // 2
console.log(employeesIn(team, "Legal").length);         // 0
```

When nothing matches, the function returns an empty array `[]`, which is still a valid `Employee[]`. The caller can loop over it safely.

---

**3. An array of summaries**

Return types can be arrays of any type, including summaries. Calling one typed function from inside another is how you build bigger things from small, checked pieces.

```ts
function summarizeAll(employees: Employee[], departments: string[]): DepartmentSummary[] {
  const result: DepartmentSummary[] = [];
  for (const department of departments) {
    result.push(summarize(employees, department));
  }
  return result;
}

function summaryLine(s: DepartmentSummary): string {
  return s.department + ": headcount " + s.headcount + ", total " + s.totalSalary;
}

for (const s of summarizeAll(team, ["Engineering", "Sales"])) {
  console.log(summaryLine(s));
}
```

Prints: `Engineering: headcount 2, total 11000` and `Sales: headcount 1, total 4000`

You can also nest calls, because each output matches the next input:

```ts
console.log(summaryLine(summarize(employeesIn(team, "Sales"), "Sales")));
// Sales: headcount 1, total 4000
```

`employeesIn` returns an `Employee[]`, which is exactly what `summarize` takes.

---

**4. The compiler protects every call**

Every function above is a contract. TypeScript checks each call and each return against it. These mistakes all stop at compile time:

```ts
function summarize(employees: Employee[], department: string): DepartmentSummary {
  return { department: department, headcount: employees.length };
}
```
```
error TS2741: Property 'totalSalary' is missing in type '{ department: string; headcount: number; }' but required in type 'DepartmentSummary'.
```

```ts
summarize(team);                    // missing an argument
summarizeAll(team, "Sales");        // a string where a string[] is needed
const s = summarize(team, "Sales");
console.log(s.average);             // a property that does not exist
const text: string = summarizeAll(team, ["Sales"]);   // wrong type for the variable
```
```
error TS2554: Expected 2 arguments, but got 1.
error TS2345: Argument of type 'string' is not assignable to parameter of type 'string[]'.
error TS2339: Property 'average' does not exist on type 'DepartmentSummary'.
error TS2322: Type 'DepartmentSummary[]' is not assignable to type 'string'.
```

**Watch out:** `npx tsx` runs your file even when it has type errors, so `console.log(s.average)` would print `undefined` instead of stopping. The errors show in your editor. Read the red underlines before you run.

---

**Recap**

- A summary type describes a whole list in one object.
- A function can take an array of objects and return a summary, or a new array.
- An empty result is `[]`, which is safe to loop over.
- The output of one typed function can be the input of the next.
- The compiler checks arguments, return values and property names for you.

**Next:** open `exercises.md` for today's project and challenges.
