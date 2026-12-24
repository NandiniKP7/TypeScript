# Day 59 Cheatsheet: Milestone 4: How to Build a Data-Validation Program

**In one sentence:** untrusted `unknown` data goes in, checks run, typed results come out, and a report is printed. Build it in layers.
**Use it when:** data comes from outside (another system, a file) and you cannot trust its shape.

## Step 0: write down first
| Question | Bakery example |
|---|---|
| Input? | a list of `unknown` values |
| Trusted type? | `Order` |
| Results? | `"accepted"` or `"rejected"` |
| Report? | one line per value, then a summary |

## The 6 layers (build bottom to top, test each alone)
| Layer | What | Example |
|---|---|---|
| 1. Types | the trusted type and result variants | `type Accepted = { status: "accepted"; ... }` |
| 2. Small guards | one per kind of value | `isNonEmptyText`, `isPositiveInteger` |
| 3. Checker | returns a list of reasons (empty = valid) | `checkOrder(value): string[]` |
| 4. Result | accepted or rejected variant | `toResult(value, position): Checked` |
| 5. Rules | calculations on trusted data only | `total(order, extraPrice = 2)` |
| 6. Report | one line per result, then a summary | a loop and `---` |

## Pattern (copy and change)
```ts
function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

function checkAge(value: unknown): string[] {
  const reasons: string[] = [];
  if (!isPositiveInteger(value)) {
    reasons.push("age must be a positive whole number");
  }
  return reasons;
}

function sum(...numbers: number[]): number {
  return numbers.reduce((a, b) => a + b, 0);
}

console.log(checkAge(30));      // []
console.log(checkAge("30"));    // [ 'age must be a positive whole number' ]
console.log(sum(...[14, 22]));  // 36
```

## Common mistakes
| Mistake | Why | Fix |
|---|---|---|
| a bad value is accepted | a guard is too loose | test each guard alone with good and bad inputs |
| stops at the first bad value | the loop returns early | record the problem and continue |
| `... is not assignable to parameter of type 'never'` | a variant has no branch | add the branch |
| a total is off | hidden step | `console.log` each piece before adding |
| optional field checked always | it may be missing | check only when `"voucher" in value` |

## Remember
- Write input, trusted type, results and report on paper first.
- Test one layer at a time with `console.log`.
- Collect all reasons for one value; keep going after a bad one.
- Every function over a union ends in `assertNever`.
