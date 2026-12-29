# Day 64 Cheatsheet: Typed Objects, Part 3

**In one sentence:** turn a list of one shape into a list of another shape: `map` for one-to-one, a `find`-based loop for grouping, and `sort` on a copy for order.
**Use it when:** you have records and need labels, summaries or a report.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| one new object per item | `list.map((m) => ({ text: m.title, long: m.minutes >= 120 }))` | a new list |
| copy with one change | `{ ...m, minutes: m.minutes + 10 }` | a new object |
| find a group | `groups.find((g) => g.genre === m.genre)` | the group or `undefined` |
| create or update | `if (found === undefined) { groups.push({ ... }); } else { found.count += 1; }` | grouped list |
| sort a copy, largest first | `[...list].sort((a, b) => b.minutes - a.minutes)` | a new sorted list |
| keep what you want first | `movies.filter((m) => m.released)` | a shorter list |
| average | `s.minutes / s.count` | a number |

## Pattern (copy and change)
```ts
type Movie = {
  title: string;
  genre: string;
  minutes: number;
};

type GenreSummary = {
  genre: string;
  count: number;
  minutes: number;
};

function summarize(list: Movie[]): GenreSummary[] {
  const groups: GenreSummary[] = [];
  for (const movie of list) {
    const found: GenreSummary | undefined = groups.find((g) => g.genre === movie.genre);
    if (found === undefined) {
      groups.push({ genre: movie.genre, count: 1, minutes: movie.minutes });
    } else {
      found.count += 1;
      found.minutes += movie.minutes;
    }
  }
  return groups;
}

const movies: Movie[] = [
  { title: "Up", genre: "family", minutes: 96 },
  { title: "Coco", genre: "family", minutes: 105 },
  { title: "Heat", genre: "crime", minutes: 170 },
];
const sorted = [...summarize(movies)].sort((a, b) => b.minutes - a.minutes);
console.log(sorted[0].genre, sorted[0].minutes);   // family 201
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| `Property 'long' is missing in type '{ text: string; }' but required in type 'Label'` | the new object lacks a property | add every property of the output type |
| `.map((m) => { text: m.title })` returns nothing useful | `{` starts a function body | wrap the object: `({ ... })` |
| the original list changed order | `sort` changes its own array | sort a copy: `[...list].sort(...)` |
| `'found' is possibly 'undefined'` | `find` can return nothing | check `found === undefined` first |
| the original objects changed | you edited the object instead of copying | `{ ...m, minutes: ... }` |

## Remember
- Write the input type and the output type in the signature.
- Group: find it, create it if `undefined`, update it otherwise.
- `sort` mutates. Sort a copy.
- Build in steps: filter, group, sort, print. Print after each step.
