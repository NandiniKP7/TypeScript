# Day 58 Cheatsheet: Exhaustive Checking with `assertNever`

**In one sentence:** after you check every variant of a union, nothing is left (type `never`), and `assertNever` makes the compiler complain if you forgot one.
**Use it when:** you handle every variant of a discriminated union and want a new variant to show you every place to update.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| the helper | `function assertNever(value: never): never { throw new Error(...) }` | only accepts "nothing left" |
| use it | `} else { return assertNever(e); }` | compiles only if all variants are handled |
| several variants, one answer | `e.mode === "a" \|\| e.mode === "b"` | shared branch |
| show a value in text | `JSON.stringify(value)` | `{"a":1}` |
| catch and read an error | `error instanceof Error ? error.message : "unknown"` | safe message |
| check unknown data | `function isX(v: unknown): v is X { ... }` | trusted type |

## Pattern (copy and change)
```ts
type Elevator =
  | { mode: "stopped" }
  | { mode: "moving"; floor: number }
  | { mode: "alarm"; message: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}

function describe(e: Elevator): string {
  if (e.mode === "stopped") {
    return "stopped";
  } else if (e.mode === "moving") {
    return `moving to floor ${e.floor}`;
  } else if (e.mode === "alarm") {
    return `alarm: ${e.message}`;
  } else {
    return assertNever(e);   // add a 4th variant and this line shows an error
  }
}

console.log(describe({ mode: "moving", floor: 4 }));   // moving to floor 4
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| `Argument of type '{ mode: "alarm"; ... }' is not assignable to parameter of type 'never'` | the `alarm` variant has no branch | add a branch for the variant the message names |
| `Function lacks ending return statement and return type does not include 'undefined'` | a path returns nothing | end with `return assertNever(e)` |
| a guard accepts a broken value | guards are not checked for completeness | update the guard when you add a variant |
| `any` data slips through | `any` skips the compiler | `assertNever` throws at run time: catch it |

## Remember
- Every check removes one variant. All removed = `never`.
- `assertNever` goes in the final `else`.
- Adding a variant = the compiler gives you a to-do list.
- Guards for outside data check `status` first, then each variant's fields.
