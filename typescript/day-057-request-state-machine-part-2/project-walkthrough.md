# Day 57: Request State Machine (Part 2): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
Three transitions move a request from one state to the next and ignore moves that do not apply. A helper prints each move. It prints:

```
start: idle -> loading
succeed: loading -> success (2 items)
start: success (2 items) -> success (2 items) (ignored)
---
succeed: idle -> idle (ignored)
start: idle -> loading
fail: loading -> error (timeout)
start: error (timeout) -> loading
succeed: loading -> success (3 items)
---
Final: success (3 items)
Successes: 1
Error messages: timeout, offline
```

## Build it step by step

### Step 1: Named variants
**Type this:**
```ts
type IdleState = { status: "idle" };
type LoadingState = { status: "loading" };
type SuccessState = { status: "success"; items: string[] };
type ErrorState = { status: "error"; message: string };
type RequestState = IdleState | LoadingState | SuccessState | ErrorState;
```
**You should see:** nothing yet.
**Why:** Each variant has a name so it can be used alone later (`SuccessState`).

### Step 2: A text for each state
**Type this:**
```ts
function label(state: RequestState): string {
  if (state.status === "success") {
    return `success (${state.items.length} items)`;
  } else if (state.status === "error") {
    return `error (${state.message})`;
  }
  return state.status;
}
```
**You should see:** nothing yet.
**Why:** After the two checks, `state` is `idle` or `loading`. Both have `status`, which is the text we want.

### Step 3: The three transitions
**Type this:**
```ts
function start(state: RequestState): RequestState {
  if (state.status === "idle" || state.status === "error") {
    return { status: "loading" };
  }
  return state;
}

function succeed(state: RequestState, items: string[]): RequestState {
  if (state.status === "loading") {
    return { status: "success", items };
  }
  return state;
}

function fail(state: RequestState, message: string): RequestState {
  if (state.status === "loading") {
    return { status: "error", message };
  }
  return state;
}
```
**You should see:** nothing yet.
**Why:** Each function accepts only the states where its move is allowed. For any other state it returns the same object, which means "no change". `{ status: "success", items }` is a shorter way to write `items: items`.

### Step 4: Print each move
**Type this:**
```ts
function step(name: string, before: RequestState, after: RequestState): RequestState {
  const note = after === before ? " (ignored)" : "";
  console.log(`${name}: ${label(before)} -> ${label(after)}${note}`);
  return after;
}
```
**You should see:** nothing yet.
**Why:** `after === before` is `true` only when the transition returned the very same object. The function returns `after` so the caller can keep it.

### Step 5: Run the sequences
**Type this:**
```ts
let state: RequestState = { status: "idle" };
state = step("start", state, start(state));
state = step("succeed", state, succeed(state, ["a", "b"]));
state = step("start", state, start(state));
console.log("---");

state = { status: "idle" };
state = step("succeed", state, succeed(state, ["x"]));
state = step("start", state, start(state));
state = step("fail", state, fail(state, "timeout"));
state = step("start", state, start(state));
state = step("succeed", state, succeed(state, ["x", "y", "z"]));
console.log("---");
console.log("Final:", label(state));
```
**You should see:** the lines from `start: idle -> loading` to `Final: success (3 items)`.
**Why:** `state` is declared with the whole union type, so it can hold any variant as it changes.

### Step 6: Filter a list of states
**Type this:**
```ts
const timeline: RequestState[] = [
  { status: "loading" },
  { status: "error", message: "timeout" },
  { status: "loading" },
  { status: "success", items: ["x", "y", "z"] },
  { status: "error", message: "offline" },
];

const successes = timeline.filter((s): s is SuccessState => s.status === "success");
const errors = timeline.filter((s): s is ErrorState => s.status === "error");
console.log("Successes:", successes.length);
console.log("Error messages:", errors.map((e) => e.message).join(", "));
```
**You should see:**
```
Successes: 1
Error messages: timeout, offline
```
**Why:** The inline guards make `errors` an `ErrorState[]`, so `e.message` is allowed.

## Check yourself
Run `npx tsx day57.ts` and `npx tsc --noEmit --strict day57.ts`. The output must match, with no compile errors.

## Recap
- Transitions take the current state and return a `RequestState`.
- Returning the same object means no change.
- Inline guards in `filter` produce lists of one variant.

## If something breaks
- **`Cannot redeclare block-scoped variable 'history'`:** `history` is a name that already exists in the browser type definitions. Use another name, such as `timeline`.
- **`Property 'items' does not exist on type 'RequestState'` inside `label`:** read `state.items` only after `state.status === "success"`.
- **Every line says `(ignored)`:** a transition returns `state` in all cases. Check that the `if` has the right status words.
