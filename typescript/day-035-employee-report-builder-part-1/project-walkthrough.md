# Day 35: Employee Report Builder, Part 1: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
Typed functions that build, describe, total and compare employees:

```
Ana (Engineering): $5000
Ben (Sales): $4000
Cara (Engineering): $6000
Dan (Support): $3500
Total salary: 18500
Highest paid: Cara
```

## What you'll learn
- A type alias for an object shape
- Functions that take and return typed objects
- Functions that take arrays of objects

## Before you start
Create `day35.ts`. Run with `npx tsx day35.ts`.

## Build it, step by step

### Step 1: The shape
**Type this:**
```ts
type Employee = { name: string; department: string; salary: number };
```
**Why:** every function below uses this shape, so the compiler can check all of them.

### Step 2: A function that returns an `Employee`
**Type this:**
```ts
function makeEmployee(name: string, department: string, salary: number): Employee {
  return { name: name, department: department, salary: salary };
}
```
**Why:** the return type says the result must have all three properties with the right types. If you forget `salary`, `tsc` shows error TS2741.

### Step 3: Describe one employee
**Type this:**
```ts
function describeEmployee(employee: Employee): string {
  return employee.name + " (" + employee.department + "): $" + employee.salary;
}
```
**Why:** the parameter is an `Employee`, so `employee.name` and the other properties are known to exist.

### Step 4: Build the team and print it
**Type this:**
```ts
const team: Employee[] = [
  makeEmployee("Ana", "Engineering", 5000),
  makeEmployee("Ben", "Sales", 4000),
  makeEmployee("Cara", "Engineering", 6000),
  makeEmployee("Dan", "Support", 3500),
];

for (const employee of team) {
  console.log(describeEmployee(employee));
}
```
**You should see:**
```
Ana (Engineering): $5000
Ben (Sales): $4000
Cara (Engineering): $6000
Dan (Support): $3500
```
**Why:** `Employee[]` is an array of employees. Each item in the loop is an `Employee`.

### Step 5: Total salary
**Type this above `team`:**
```ts
function totalSalary(employees: Employee[]): number {
  let total = 0;
  for (const employee of employees) {
    total += employee.salary;
  }
  return total;
}
```
**And at the bottom:**
```ts
console.log("Total salary:", totalSalary(team));
```
**You should see:** `Total salary: 18500`
**Why:** a running total over an array of objects, as you did on Day 5, now inside a typed function.

### Step 6: Highest paid
**Type this above `team`:**
```ts
function highestPaid(employees: Employee[]): Employee {
  let best = employees[0];
  for (const employee of employees) {
    if (employee.salary > best.salary) {
      best = employee;
    }
  }
  return best;
}
```
**And at the bottom:**
```ts
console.log("Highest paid:", highestPaid(team).name);
```
**You should see:** `Highest paid: Cara`
**Why:** `best` holds the best employee so far. The function returns a whole `Employee`, so you can read `.name` straight from the call.

## Check yourself
Six lines of output, matching the top of this page. Try making an employee without a salary: `tsc` should complain before you run anything.

## Recap
- `type Employee = { ... }` names an object shape.
- Parameters and return types can be objects, arrays of objects, or arrays of strings.
- The compiler checks every object against the shape.

## If something breaks
- **TS2741 "Property ... is missing":** an object does not have every property of its type.
- **TS2551 "Did you mean ...":** a property name is misspelled.
- **`Cannot read properties of undefined`:** `highestPaid` was called with an empty list, so `employees[0]` does not exist.
