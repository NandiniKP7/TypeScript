# Day 68 Cheatsheet: Interfaces, Part 2

**In one sentence:** an interface can hold other interfaces and lists, and `extends` builds a bigger interface from a smaller one.

**Use when:** one shape is "another shape plus a few more properties" (an admin is a user), or a record contains other records.

## Syntax

| You write | It means |
|---|---|
| `home: Address` | a property that is another interface |
| `hobbies: string[]` | a property that is a list |
| `interface Teacher extends Person { ... }` | everything in `Person`, plus more |
| `interface X extends A, B { ... }` | everything in `A` and `B`, plus more |
| `function f(p: Person)` | accepts a `Person` and any interface that extends it |
| `list.includes("a")` | `true` when the value is in the list |

## Pattern

```ts
interface Person {
  name: string;
  hobbies: string[];
}

interface Teacher extends Person {
  subject: string;
}

function greet(p: Person): string {
  return `Hello ${p.name}`;
}

const bo: Teacher = { name: "Bo", hobbies: ["golf"], subject: "Maths" };
console.log(greet(bo));                           // Hello Bo
console.log(bo.hobbies.includes("golf"));         // true
console.log(bo.hobbies.length === 0 ? "none" : bo.hobbies.join(", "));   // golf
```

## Common mistakes

| Mistake | Real error |
|---|---|
| use a base object as the extended type | `Property 'subject' is missing in type 'Person' but required in type 'Teacher'.` |
| read an extended property on the base | `Property 'subject' does not exist on type 'Person'.` |
| same name, different types in two bases | `Interface 'C' cannot simultaneously extend types 'A' and 'B'.` |

## Remember

- `extends` means "is a": a teacher is a person.
- Extended object where the base is expected: fine. The reverse: error.
- "Has a" is a property (a person has an address), not `extends`.
- A nested value is read from the outside in: `p.home.city`.
