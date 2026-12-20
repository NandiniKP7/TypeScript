# Day 56: Request State Machine (Part 1): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A request is `idle`, `loading`, `success` (with items) or `error` (with a message). A list of four states is described one line each, then the spinners and the items shown are counted. It prints:

```
idle: nothing requested yet
loading: please wait
success: 3 items (apple, pear, plum)
error: server not found
Spinners needed: 1
Items shown: 3
```

## Build it step by step

### Step 1: The union
**Type this:**
```ts
type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; items: string[] }
  | { status: "error"; message: string };
```
**You should see:** nothing yet.
**Why:** `status` is the discriminant. Each member has its own literal word and only the data it needs. A request that is `loading` cannot also have a `message`.

### Step 2: Four states
**Type this:**
```ts
const states: RequestState[] = [
  { status: "idle" },
  { status: "loading" },
  { status: "success", items: ["apple", "pear", "plum"] },
  { status: "error", message: "server not found" },
];
```
**You should see:** nothing yet.
**Why:** Each object matches exactly one member. Try `{ status: "success" }` and read the compile error (the items are missing), then remove it.

### Step 3: Describe a state
**Type this:**
```ts
function describe(state: RequestState): string {
  if (state.status === "idle") {
    return "idle: nothing requested yet";
  } else if (state.status === "loading") {
    return "loading: please wait";
  } else if (state.status === "success") {
    return `success: ${state.items.length} items (${state.items.join(", ")})`;
  } else {
    return `error: ${state.message}`;
  }
}

for (const state of states) {
  console.log(describe(state));
}
```
**You should see:** the first four lines of the output.
**Why:** In the `success` branch, `state.items` is allowed. In the final `else`, only `error` is left, so `state.message` is allowed.

### Step 4: The spinner check
**Type this:**
```ts
function showSpinner(state: RequestState): boolean {
  return state.status === "loading";
}
```
**You should see:** nothing yet.
**Why:** A function can use the discriminant alone, with no data needed.

### Step 5: Count with a loop
**Type this:**
```ts
let spinners = 0;
let itemsShown = 0;
for (const state of states) {
  if (showSpinner(state)) {
    spinners++;
  }
  if (state.status === "success") {
    itemsShown += state.items.length;
  }
}
console.log("Spinners needed:", spinners);
console.log("Items shown:", itemsShown);
```
**You should see:**
```
Spinners needed: 1
Items shown: 3
```
**Why:** The check `state.status === "success"` makes `state.items` safe inside the `if`.

## Check yourself
Run `npx tsx day56.ts` and `npx tsc --noEmit --strict day56.ts`. The output must match, with no compile errors.

## Recap
- `status` is the discriminant: one shared property, a different literal word in each member.
- `===` on the discriminant narrows to one member.
- Each member holds only its own data.

## If something breaks
- **`Property 'items' does not exist on type 'RequestState'`:** read `state.items` only inside the `state.status === "success"` check.
- **`Type '"loaded"' is not assignable to type ...`:** the word is not one of the four statuses. Check the spelling.
- **`Property 'message' is missing`:** an `error` object needs `message`. Add it.
