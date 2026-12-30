# Day 66 Cheatsheet: Object Utility Methods, Part 2

**In one sentence:** use `obj[key]` to choose a property at run time (the key must be a union of exact names), and `{ [k: string]: T }` for dictionaries with any text key.
**Use it when:** the property name is in a variable, or you do not know the names ahead of time.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| read with text | `hero["health"]` | same as `hero.health` |
| read with a variable | `type StatName = "name" \| "health";` then `hero[stat]` | works: `stat` is exact |
| a function for any stat | `function read(h: Hero, s: StatName): string \| number { return h[s]; }` | union result |
| a dictionary type | `type Counts = { [name: string]: number };` | any text key |
| add or change a key | `pack["rope"] = 1;` | key added |
| is a key there? | `"rope" in pack` | `true` / `false` |
| value or fallback | `pack["rope"] ?? 0` | `0` if missing |
| count into a dictionary | `counts[t] = (counts[t] ?? 0) + 1;` | counter per key |
| type of one property | `Hero["health"]` | `number` |
| number of keys | `Object.keys(pack).length` | `2` |

## Pattern (copy and change)
```ts
type Hero = {
  name: string;
  health: number;
  level: number;
};

type StatName = "name" | "health" | "level";

const before: Hero = { name: "Rae", health: 90, level: 3 };
const after: Hero = { name: "Rae", health: 55, level: 4 };
const stats: StatName[] = ["name", "health", "level"];

let changed = 0;
for (const stat of stats) {
  if (before[stat] !== after[stat]) {
    console.log(`${stat}: ${before[stat]} -> ${after[stat]}`);
    changed += 1;
  }
}
console.log(`Changed: ${changed} of ${stats.length}`);
// health: 90 -> 55
// level: 3 -> 4
// Changed: 2 of 3
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| `Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'Hero'` | the key is a plain `string` | give the key the type `StatName` |
| `Property 'helth' does not exist on type 'Hero'. Did you mean 'health'?` | a typo | use the suggested name |
| a missing dictionary key looks like a number | the index signature says every value is a number | use `?? 0`, `in`, or `number \| undefined` |
| `Object.keys(obj)` result rejected as a key | `Object.keys` gives `string[]` | keep your own `StatName[]` list |
| counts start as `NaN` | `undefined + 1` | `(counts[k] ?? 0) + 1` |

## Remember
- A variable key needs a union of exact names, not `string`.
- A dictionary can have any text keys; a missing key is `undefined`.
- `a ?? b` means "`a`, or `b` if `a` is missing".
- One loop over a list of names replaces many copies of the same code.
