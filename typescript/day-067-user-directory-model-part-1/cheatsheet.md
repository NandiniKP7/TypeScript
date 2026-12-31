# Day 67 Cheatsheet: Interfaces, Part 1

**In one sentence:** an `interface` names the shape of an object; `?` makes a property optional and `readonly` locks it after creation.

**Use when:** a record has a fixed shape, some fields may be missing, and some fields (like an id) must never change.

## Syntax

| You write | It means |
|---|---|
| `interface Recipe { title: string; }` | name an object shape (no `=`) |
| `note?: string` | optional: type is `string \| undefined` |
| `readonly id: number` | set once, never changed |
| `r.note ?? "none"` | the value, or `"none"` when `undefined` |
| `r.note?.length` | `undefined` instead of a crash |
| `Recipe[]` | a list of recipes |
| `Recipe \| undefined` | "a recipe, or not found" |

## Pattern

```ts
interface Recipe {
  readonly id: number;
  title: string;
  note?: string;
}

function findById(list: Recipe[], id: number): Recipe | undefined {
  return list.find((r) => r.id === id);
}

const book: Recipe[] = [{ id: 1, title: "Soup" }];

const found = findById(book, 1);
if (found !== undefined) {
  found.note = "needs salt";
  console.log(found.note);                 // needs salt
}
console.log(book[0].note ?? "no note");    // needs salt
console.log(findById(book, 9) === undefined);   // true
```

## Common mistakes

| Mistake | Real error |
|---|---|
| use an optional value directly | `'pie.note' is possibly 'undefined'.` |
| give it to a `string` variable | `Type 'string \| undefined' is not assignable to type 'string'.` |
| change a readonly property | `Cannot assign to 'id' because it is a read-only property.` |
| use a `find` result without checking | `'found' is possibly 'undefined'.` |

## Remember

- An interface is a contract; it exists only for the compiler.
- `?` means "check before you use it".
- `readonly` protects ids from accidental changes.
- A lookup that may fail returns `Thing | undefined`.
