# Day 35: Function Contracts, Part 1: Typed Objects and Arrays

**Project today:** Employee Report Builder, part 1 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Describing the shape of an object so functions can accept it
- Functions that return a typed object
- Functions that take an array of objects
- How the compiler catches wrong objects

Create `day35.ts` and run it with `npx tsx day35.ts`.

---

**1. A function that takes an object**

A function's **contract** is its parameter types and its return type. So far the parameters were numbers and strings. A parameter can also be an object. You describe the object's **shape** (its property names and the type of each) in the parameter type.

```ts
function describeEmployee(employee: { name: string; salary: number }): string {
  return employee.name + " earns $" + employee.salary;
}

console.log(describeEmployee({ name: "Ana", salary: 5000 }));   // Ana earns $5000
```

`{ name: string; salary: number }` means: "an object with a `name` that is a string and a `salary` that is a number". Properties are separated by `;` in a type.

---

**2. Naming the shape with `type`**

Writing the shape over and over is long. Use a type alias (Day 32) to name it. A type alias can name an object shape, as it can name a function shape.

```ts
type Employee = { name: string; department: string; salary: number };

function describe(employee: Employee): string {
  return employee.name + " (" + employee.department + ")";
}

const ana: Employee = { name: "Ana", department: "Engineering", salary: 5000 };
console.log(describe(ana));   // Ana (Engineering)
```

Now `Employee` is a type, like `string` or `number`. The variable `ana` is annotated as an `Employee`, so TypeScript checks it.

---

**3. Returning a typed object**

A function can build and return an object. The return type tells everyone what shape comes back.

```ts
function makeEmployee(name: string, department: string, salary: number): Employee {
  return { name: name, department: department, salary: salary };
}

const ben = makeEmployee("Ben", "Sales", 4000);
console.log(ben.name, ben.salary);   // Ben 4000
```

Because the return type is `Employee`, `ben.name` and `ben.salary` are known to be a string and a number. Your editor can suggest property names as you type.

---

**4. The compiler checks the shape**

TypeScript reports a mistake in an object that does not match the type.

```ts
const a: Employee = { name: "Ana", department: "Sales" };
const b: Employee = { name: "Ben", department: "Sales", salary: "4000" };
const c: Employee = { name: "Cara", department: "Sales", salary: 10, age: 30 };
```

Errors:

```
error TS2741: Property 'salary' is missing in type '{ name: string; department: string; }' but required in type 'Employee'.
error TS2322: Type 'string' is not assignable to type 'number'.
error TS2353: Object literal may only specify known properties, and 'age' does not exist in type 'Employee'.
```

A missing property, a wrong type and an extra property are all caught. A typo when reading a property is caught too: `employee.nme` gives `error TS2551: Property 'nme' does not exist on type 'Employee'. Did you mean 'name'?`

---

**5. A function that takes an array of objects**

Add `[]` after the type name to say "an array of these". Then loop as usual. Each item in the loop is known to be an `Employee`.

```ts
function totalSalary(employees: Employee[]): number {
  let total = 0;
  for (const employee of employees) {
    total += employee.salary;
  }
  return total;
}

console.log(totalSalary([ana, ben]));   // 9000
```

---

**6. Returning an array, and returning one item from an array**

Return types can be `string[]` or `Employee`, just as well as `number`.

```ts
function names(employees: Employee[]): string[] {
  const result: string[] = [];
  for (const employee of employees) {
    result.push(employee.name);
  }
  return result;
}

function highestPaid(employees: Employee[]): Employee {
  let best = employees[0];
  for (const employee of employees) {
    if (employee.salary > best.salary) {
      best = employee;
    }
  }
  return best;
}

console.log(names([ana, ben]).join(", "));   // Ana, Ben
console.log(highestPaid([ana, ben]).name);   // Ana
```

**Watch out:** `highestPaid` starts with `employees[0]`, so it expects a list with at least one employee. With an empty list there is no first item, and the answer is not safe to use. Later lessons show how to handle that case.

---

**Recap**

- A function's contract is its parameter types and return type.
- `{ name: string; salary: number }` describes an object shape. `type Employee = { ... }` names it.
- A function can take an object, return an object, or take and return arrays of objects.
- The compiler catches missing, extra and wrongly typed properties, and misspelled property names.

**Next:** open `exercises.md` for today's project and challenges.
