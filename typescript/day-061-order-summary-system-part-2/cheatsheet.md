# Day 61 Cheatsheet: Objects, Part 2

**In one sentence:** real data has layers (objects inside objects, lists inside objects). Read it with dots and `[index]`, and use a loop inside a loop for lists inside lists.
**Use it when:** a record has a nested object (a customer) or a nested list (items) and you must total, filter or find the biggest.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| a nested object | `train.route.from` | `Oslo` |
| a nested list | `train.wagons[1].free` | `30` |
| a true/false test | `if (t.delayed) { ... }` | no `=== true` needed |
| "not" | `if (!t.delayed) { ... }` | true when false |
| a short if/else | `t.delayed ? "delayed" : "on time"` | one of two texts |
| keep matching objects | `list.filter((t) => t.route.from === "Oslo")` | a new list |
| skip this round | `continue;` | next object |
| average | `sum / list.length` | a number |

## Pattern (copy and change)
```ts
const trains = [
  { id: 101, wagons: [{ free: 12 }, { free: 30 }] },
  { id: 102, wagons: [{ free: 5 }] },
];

let bestId = 0;
let bestFree = 0;
for (const train of trains) {
  let totalFree = 0;                 // inside the outer loop: restarts for each train
  for (const wagon of train.wagons) {
    totalFree += wagon.free;
  }
  if (totalFree > bestFree) {
    bestFree = totalFree;
    bestId = train.id;
  }
}
console.log(`Most free: train ${bestId} with ${bestFree}`);   // Most free: train 101 with 42
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| totals keep growing (18, 53, 203) | `let total = 0` is outside the outer loop | move it inside the outer loop |
| `Property 'city' does not exist on type ...` | you skipped a level | `order.customer.city`, not `order.city` |
| `if (t.delayed === true)` | works, but longer | `if (t.delayed)` |
| the wrong id printed for the biggest | you kept only the number | also save the id when you update the best |
| inactive items still count | you forgot to skip them | `if (!x.active) { continue; }` first |

## Remember
- Read layers left to right: dots for objects, `[index]` for lists.
- A total that is per object starts at 0 inside the loop.
- To find the biggest, keep the best value and what you need to print about it.
- Work everything out from the data. Never type results in by hand.
