# Day 69 Cheatsheet: Type Aliases Beyond Functions

**In one sentence:** `type Name = ...` gives a name to any type: a number, a union, an object, a function or a tuple.

**Use when:** a type is used in several places, or you want a limited set of allowed words.

## Syntax

| You write | It means |
|---|---|
| `type ClassId = number;` | another name for `number` |
| `type Ref = string \| number;` | either one |
| `type Level = "easy" \| "hard";` | only these exact words |
| `type Printer = (s: Spot) => string;` | a function type |
| `type Hours = [number, number];` | a tuple: exactly two numbers |
| `type C = A & B;` | all properties of `A` and `B` |
| `interface` vs `type` | only `type` aliases unions and tuples; only `interface` merges and uses `extends` |

## Pattern

```ts
type Level = "easy" | "hard";
type Hours = [number, number];
type Course = { title: string; level: Level; hours: Hours };
type Open = Course & { open: boolean };

const yoga: Course = { title: "Yoga", level: "easy", hours: [9, 17] };
const live: Open = { ...yoga, open: true };

console.log(live.level, live.hours[1], live.open);   // easy 17 true
```

## Common mistakes

| Mistake | Real error |
|---|---|
| a word that is not in the union | `Type '"medium"' is not assignable to type 'Level'.` |
| tuple with the wrong size | `Type '[number]' is not assignable to type 'Hours'.` |
| untyped list given to a union parameter | `Argument of type 'string' is not assignable to parameter of type 'Level'.` |
| two aliases with the same name | `Duplicate identifier 'Spot'.` |

## Remember

- An alias is only a name; it adds meaning, not new behaviour.
- Annotate lists of union words (`Level[]`), or the items are plain `string`.
- `tuple[0]` is the first item, `tuple[1]` the second.
- Pick one style (`type` or `interface`) per project.
