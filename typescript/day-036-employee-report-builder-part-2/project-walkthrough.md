# Day 36: Employee Report Builder, Part 2: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A salary report built from small typed functions:

```
=== Salary Report ===
Engineering | headcount 2 | total 11000 | average 5500
Sales | headcount 2 | total 8500 | average 4250
Support | headcount 1 | total 3500 | average 3500
Legal | headcount 0 | total 0 | average 0
Company total: 23000
Largest department: Engineering
```

## What you'll learn
- A summary type and functions that return it
- Typed arrays as return values
- Chaining typed functions

## Before you start
Create `day36.ts`. Run with `npx tsx day36.ts`.

## Build it, step by step

### Step 1: Types and data
**Type this:**
```ts
type Employee = { name: string; department: string; salary: number };

type DepartmentSummary = {
  department: string;
  headcount: number;
  totalSalary: number;
  averageSalary: number;
};

const team: Employee[] = [
  { name: "Ana", department: "Engineering", salary: 5000 },
  { name: "Ben", department: "Sales", salary: 4000 },
  { name: "Cara", department: "Engineering", salary: 6000 },
  { name: "Dan", department: "Support", salary: 3500 },
  { name: "Eve", department: "Sales", salary: 4500 },
];
```
**Why:** two shapes: one for a person, one for the summary of a department.

### Step 2: Employees of one department
**Type this above `team`:**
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
```
**And at the bottom, a quick test (delete it later):**
```ts
console.log(employeesIn(team, "Sales").length);
```
**You should see:** `2`
**Why:** the function returns a new array holding only the matches. A department with nobody gives `[]`.

### Step 3: Summarize one department
**Type this under `employeesIn`:**
```ts
function summarize(employees: Employee[], department: string): DepartmentSummary {
  const members = employeesIn(employees, department);
  let totalSalary = 0;
  for (const member of members) {
    totalSalary += member.salary;
  }
  let averageSalary = 0;
  if (members.length > 0) {
    averageSalary = totalSalary / members.length;
  }
  return {
    department: department,
    headcount: members.length,
    totalSalary: totalSalary,
    averageSalary: averageSalary,
  };
}
```
**Why:** `summarize` calls `employeesIn`, so the filtering is written once. The `if` stops a division by zero for an empty department. The returned object must have all four properties, or `tsc` reports an error.

### Step 4: Many summaries and a line of text
**Type this:**
```ts
function summarizeAll(employees: Employee[], departments: string[]): DepartmentSummary[] {
  const result: DepartmentSummary[] = [];
  for (const department of departments) {
    result.push(summarize(employees, department));
  }
  return result;
}

function summaryLine(summary: DepartmentSummary): string {
  return (
    summary.department +
    " | headcount " + summary.headcount +
    " | total " + summary.totalSalary +
    " | average " + summary.averageSalary
  );
}
```
**Why:** the brackets around the `return` expression let it continue over several lines.

### Step 5: The largest department
**Type this:**
```ts
function largestDepartment(summaries: DepartmentSummary[]): DepartmentSummary {
  let largest = summaries[0];
  for (const summary of summaries) {
    if (summary.headcount > largest.headcount) {
      largest = summary;
    }
  }
  return largest;
}
```
**Why:** the same "best so far" idea as `highestPaid`. Because it uses `>` (not `>=`), the first department wins a tie.

### Step 6: Build the report and print it
**Type this:**
```ts
function buildReport(employees: Employee[], departments: string[]): string[] {
  const lines: string[] = ["=== Salary Report ==="];
  const summaries = summarizeAll(employees, departments);
  let companyTotal = 0;
  for (const summary of summaries) {
    lines.push(summaryLine(summary));
    companyTotal += summary.totalSalary;
  }
  lines.push("Company total: " + companyTotal);
  lines.push("Largest department: " + largestDepartment(summaries).department);
  return lines;
}

const report = buildReport(team, ["Engineering", "Sales", "Support", "Legal"]);
for (const line of report) {
  console.log(line);
}
```
**You should see:** the full report from the top of this page.
**Why:** `buildReport` only combines the smaller functions. Each one has a clear input and output, which is what makes the code easy to check. Delete the quick test from Step 2 if you kept it.

## Check yourself
Seven lines of output matching the top of this page. Change one salary and check that the totals move.

## Recap
- A summary type holds the answers about a whole list.
- Small typed functions chain into a bigger one.
- An empty result is `[]` and still works with loops.
- Compile errors show wrong calls before you run.

## If something breaks
- **TS2741 about a missing property:** a returned object does not have all four properties of `DepartmentSummary`.
- **`average NaN`:** you divided by zero for an empty department. Keep the `if (members.length > 0)` check.
- **Wrong "Largest department":** check that you compare `summary.headcount` and not `summary.totalSalary`.
