# Day 57 Cheatsheet: Discriminated Unions (Part 2): Safe State Variants

**In one sentence:** give each state its own small type with a `status` label, join them with `|`, and write moves (transitions) that take the current state and return the next one.
**Use it when:** a thing is in exactly one state at a time (packed, shipped, loading, error...) and each state has different data.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| one type per state | `type Shipped = { status: "shipped"; carrier: string };` | a type with a fixed label |
| join them ("or") | `type Parcel = Packed \| Shipped;` | a union |
| use a field only one state has | `if (p.status === "shipped") { p.carrier }` | safe (narrowing) |
| ask for one state only | `function f(p: Shipped)` | the caller must check first |
| a move that is not allowed | `return p;` | the same object back |
| was the move ignored? | `after === before` | `true` = same object |
| keep one state of a list | `list.filter((p): p is Shipped => p.status === "shipped")` | `Shipped[]` |
| items in a list / as text | `items.length` / `items.join(", ")` | `2` / `book, pen` |
| count by status | `if (p.status === "shipped") { shipped++; }` | a counter goes up |

## Pattern (copy and change)
```ts
type Parcel =
  | { status: "packed"; items: string[] }
  | { status: "shipped"; carrier: string };

function ship(p: Parcel): Parcel {
  if (p.status === "packed") {
    return { status: "shipped", carrier: "Speedy" };   // allowed: a NEW object
  }
  return p;                                            // not allowed: the SAME object
}

function step(name: string, before: Parcel, after: Parcel): Parcel {
  const ignored = after === before ? " (ignored)" : "";
  console.log(`${name}: ${before.status} -> ${after.status}${ignored}`);
  return after;   // print one line, hand the result back
}

let parcel: Parcel = { status: "packed", items: ["book"] };
parcel = step("ship", parcel, ship(parcel));   // ship: packed -> shipped
parcel = step("ship", parcel, ship(parcel));   // ship: shipped -> shipped (ignored)
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| `Property 'carrier' does not exist on type 'Parcel'` | you did not check `status` first | wrap it in `if (p.status === "shipped")` |
| `Property 'carrier' is missing in type 'ReturnedParcel' but required in type 'ShippedParcel'` | variants are not interchangeable | give each state only its own fields |
| `{ a: 1 } === { a: 1 }` is `false` | `===` on objects asks "same object?" | compare fields, or compare to the object you passed in |
| `.filter(...)` result is still `Parcel[]` | no type guard | write `(p): p is Shipped => ...` |
| forgot to save the move | `step(...)` returns the new state | `parcel = step(..., parcel, ...)` |

## Remember
- The `status` label tells TypeScript which state you hold.
- A move that is not allowed returns the same object, not a copy.
- `step` only prints and returns `after`. The move decides.
- Draw the arrows (packed -> shipped -> delivered) on paper before coding.
- Run after every function.
