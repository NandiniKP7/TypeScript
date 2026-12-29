# Day 65 Cheatsheet: Object Utility Methods, Part 1

**In one sentence:** `Object.keys`, `Object.values` and `Object.entries` turn an object's properties into arrays so you can loop over all of them.
**Use it when:** you do not know the property names in advance, or you want to treat all properties the same way.

## Syntax
| I want to... | Write | Result |
|---|---|---|
| the names | `Object.keys(obj)` | `string[]` |
| how many properties | `Object.keys(obj).length` | `6` |
| the values | `Object.values(obj)` | array of values |
| key and value pairs | `Object.entries(obj)` | `[ ['a', 1], ['b', true] ]` |
| key / value of one entry | `entry[0]` / `entry[1]` | the key / the value |
| the type of a value | `typeof entry[1]` | `"string"`, `"number"`, `"boolean"` |
| entries to one line | `Object.entries(obj).map((e) => `${e[0]}=${e[1]}`).join("; ")` | `a=1; b=2` |

## Pattern (copy and change)
```ts
const box = {
  owner: "Mia",
  sandwiches: 2,
  drinks: 1,
  nutFree: true,
  sealed: false,
};

let sum = 0;
const flags: string[] = [];
for (const entry of Object.entries(box)) {
  console.log(`${entry[0]} = ${entry[1]} (${typeof entry[1]})`);
  if (typeof entry[1] === "number") {
    sum += entry[1];
  } else if (entry[1] === true) {
    flags.push(entry[0]);
  }
}
console.log(`Sum: ${sum}, flags: ${flags.join(", ")}`);
// owner = Mia (string)
// sandwiches = 2 (number)
// drinks = 1 (number)
// nutFree = true (boolean)
// sealed = false (boolean)
// Sum: 3, flags: nutFree
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| error on `sum += entry[1]` | the value might be text or a flag | check `typeof entry[1] === "number"` first |
| `const nums: number[] = Object.values(obj)` fails | the values are not all numbers | only works when every value is a number |
| flags list includes `false` ones | you tested `if (entry[1])` | compare `entry[1] === true` |
| changing the array changed nothing in the object | the arrays are copies | change the object itself |
| writing `obj.port` inside the loop | defeats the purpose | use `entry[0]` and `entry[1]` |

## Remember
- keys = names, values = values, entries = `[key, value]` pairs.
- They return new arrays, so `.length`, loops and `join` work.
- Mixed values need a `typeof` check before you use them.
- Make collectors (`const list: string[] = []`, `let sum = 0`) before the loop.
