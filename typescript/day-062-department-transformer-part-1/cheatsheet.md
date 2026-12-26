# Day 62 Cheatsheet: Typed Objects, Part 1

**In one sentence:** `type Name = { ... }` gives a name to the shape of an object, and TypeScript checks every object against it.
**Use it when:** the same kind of record (a pet, an employee, a course) is used in more than one place.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| name a shape | `type Pet = { name: string; age: number; };` | a type (compile time only) |
| use it for a variable | `const rex: Pet = { name: "Rex", age: 4 };` | checked object |
| a list of them | `const shelter: Pet[] = [ ... ];` | every item checked |
| a typed parameter | `function describe(pet: Pet): string` | callers must pass a `Pet` |
| a shape used once | `function f(p: { name: string; age: number })` | inline annotation |
| keep matching objects | `shelter.filter((p) => !p.adopted)` | a new `Pet[]` |
| objects to text | `list.map(summary).join(", ")` | one text |
| the biggest object | `let oldest: Pet = list[0];` then `if (p.age > oldest.age) { oldest = p; }` | the whole object |

## Pattern (copy and change)
```ts
type Pet = {
  id: number;
  name: string;
  age: number;
  adopted: boolean;
};

function describe(pet: Pet): string {
  return `${pet.name}: ${pet.age}`;
}

const shelter: Pet[] = [
  { id: 1, name: "Rex", age: 4, adopted: false },
  { id: 2, name: "Mia", age: 2, adopted: true },
];

let waiting = 0;
for (const pet of shelter) {
  console.log(describe(pet));
  if (!pet.adopted) {
    waiting += 1;
  }
}
console.log(`Waiting: ${waiting}`);
// Rex: 4
// Mia: 2
// Waiting: 1
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| `Type 'string' is not assignable to type 'number'` | a value has the wrong type | give the property the right type |
| `Property 'age' is missing in type '...' but required in type 'Pet'` | the object lacks a property | add it |
| a variable named `open` or `top` gives an error | browser type definitions already use the name | choose another name (`openCourses`, `highest`) |
| `.filter` result used as one object | `filter` returns a list | take `result[0]` or loop over it |
| shape repeated in 3 places | inline annotations everywhere | name it once with `type` |

## Remember
- `type` exists only for the compiler. It disappears when the program runs.
- Use the name for variables, lists, parameters and return values.
- A function that asks for fewer properties accepts a full object.
- To find the biggest, keep the whole object.
