# Day 57: Discriminated Unions (Part 2): Safe State Variants

**Project today:** Request state machine, part 2 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

## What you will learn
- Why separate variants make impossible states impossible
- Naming each variant and using one variant as a parameter type
- Functions that move from one state to the next (transitions)
- Filtering and counting variants

Create `day57.ts` and run it with `npx tsx day57.ts`. To see compile errors, run `npx tsc --noEmit --strict day57.ts`.

---

**1. The problem: a type that allows impossible states**

Here a request is described with optional properties.

```ts
type Loose = { loading: boolean; data?: string[]; error?: string };

const impossible: Loose = { loading: true, data: ["a"], error: "failed" };
console.log(impossible);   // { loading: true, data: [ 'a' ], error: 'failed' }
```

This object says the request is loading, has data and has failed, all at once. The compiler accepts it, and every function that reads it must guess which fields to trust.

---

**2. The fix: one variant for each state**

With a discriminated union, each state is its own object type. It has only the data that makes sense for that state.

```ts
type IdleState = { status: "idle" };
type LoadingState = { status: "loading" };
type SuccessState = { status: "success"; items: string[] };
type ErrorState = { status: "error"; message: string };

type RequestState = IdleState | LoadingState | SuccessState | ErrorState;
```

A state with `status: "loading"` cannot have `items` or `message`. A state with `status: "success"` must have `items`. The impossible combinations cannot be written.

---

**3. A named variant as a parameter type**

When a function only makes sense for one variant, ask for that variant. The caller must narrow first.

```ts
function showItems(state: SuccessState): string {
  return state.items.join(", ");
}

const current: RequestState = { status: "success", items: ["a", "b"] };
if (current.status === "success") {
  console.log(showItems(current));   // a, b
}
```

Without the `if`, `showItems(current)` is an error, because `current` could be any of the four.

---

**4. Transitions: from one state to the next**

A **transition** is a function that takes the current state and returns the next state. Its return type is the whole union, because the next state can be any variant.

```ts
function start(state: RequestState): RequestState {
  if (state.status === "idle" || state.status === "error") {
    return { status: "loading" };
  }
  return state;
}

console.log(start({ status: "idle" }));                    // { status: 'loading' }
console.log(start({ status: "error", message: "x" }));     // { status: 'loading' }
```

The rule here: a request can start from `idle` or from `error` (a retry). In every other state, nothing changes.

---

**5. Ignoring a transition that does not apply**

Returning the same `state` object means "no change". You can detect that with `===`, which compares whether two names point to the exact same object.

```ts
const same: RequestState = { status: "success", items: [] };
console.log(start(same) === same);   // true   (nothing changed)
```

Each transition checks the current state and gives back either a new variant or the same object. The rules about what may follow what are written in one place.

---

**6. Filter variants with an inline guard**

You can write a guard directly inside `filter`. The result is a list of one variant.

```ts
const list: RequestState[] = [
  { status: "loading" },
  { status: "success", items: ["a"] },
  { status: "error", message: "m" },
  { status: "success", items: ["b", "c"] },
];

const successes = list.filter((item): item is SuccessState => item.status === "success");
console.log(successes.length);      // 2
console.log(successes[1].items);    // [ 'b', 'c' ]
```

Read `(item): item is SuccessState => ...` as a small guard function. `successes` is a `SuccessState[]`.

---

**7. Count by status**

```ts
let loadingCount = 0;
let errorCount = 0;
for (const item of list) {
  if (item.status === "loading") {
    loadingCount++;
  } else if (item.status === "error") {
    errorCount++;
  }
}
console.log(loadingCount, errorCount);   // 1 1
```

---

**8. Watch out: variants are not interchangeable**

```ts
const e: ErrorState = { status: "error", message: "bad" };
const bad: SuccessState = e;   // ERROR
```

The compiler says: `Property 'items' is missing in type 'ErrorState' but required in type 'SuccessState'.`

---

**Recap**
- Separate variants carry only their own data, so impossible states cannot be written.
- Name each variant with `type`, then combine them in a union.
- A parameter can ask for one named variant, and the caller narrows first.
- A transition takes the current state and returns a `RequestState`.
- `filter` with `(item): item is SuccessState => ...` gives a list of one variant.

**Next:** open `exercises.md` for today's project and challenges.
