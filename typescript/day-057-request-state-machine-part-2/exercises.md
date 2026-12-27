# Day 57 Exercises: The Parcel That Can't Be Lost 📦 — Discriminated Unions (Part 2): Safe State Variants

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** a request is always in **one** state (idle, loading, success or error), and each state carries only its own data. You write small functions that move from one state to the next (transitions), and a helper that prints what each move did.

**Why it matters at work:** with one loose type, a request can be "loading, with data, and failed" at once. With one type per state, impossible combinations cannot be written, and every function knows which fields it can trust.

## Before you start

Create `day57.ts` in your `ts-days` folder. Run it with `npx tsx day57.ts` and check types with `npx tsc --noEmit --strict day57.ts`.

Start your file with these types and this list. Copy them exactly:

```ts
type IdleState = { status: "idle" };
type LoadingState = { status: "loading" };
type SuccessState = { status: "success"; items: string[] };
type ErrorState = { status: "error"; message: string };
type RequestState = IdleState | LoadingState | SuccessState | ErrorState;

const timeline: RequestState[] = [
  { status: "loading" },
  { status: "error", message: "timeout" },
  { status: "loading" },
  { status: "success", items: ["x", "y", "z"] },
  { status: "error", message: "offline" },
];
```

## Today's project: Request State Machine, part 2

**What it does:** a request moves between states (idle, loading, success, error). Some moves are allowed and some are not. Your program tries a list of moves and prints what happened to each one.

**Requirements** (build them in this order and run after each one)

1. Write `label(state: RequestState): string`. It turns a state into short text: `success (<n> items)` for success, `error (<message>)` for error, and the plain status word for `idle` and `loading`.
   *Example:* `label({ status: "success", items: ["a", "b"] })` gives `success (2 items)`. `label({ status: "idle" })` gives `idle`.
   *Help:* README, "Turn a state into text: `label`" (check the status, then use that state's fields).

2. Write three moves. Each takes the current state and returns the next state (a `RequestState`):
   - `start(state)`: allowed from `idle` or `error`. It gives `{ status: "loading" }`.
   - `succeed(state, items)`: allowed only from `loading`. It gives a `success` state with the items.
   - `fail(state, message)`: allowed only from `loading`. It gives an `error` state with the message.

   If a move is **not allowed** from the current state, return the **same object** you received.
   *Example:* `start({ status: "idle" })` gives `{ status: "loading" }`. `start({ status: "success", items: [] })` gives the same object back.
   *Help:* README, "Moves: from one state to the next" (`ship` is the same pattern as `start`).

3. Write `step(name: string, before: RequestState, after: RequestState): RequestState`. It is a helper that **prints one line for one move** and returns `after`. The line is `<name>: <label(before)> -> <label(after)>`, followed by ` (ignored)` when `after` is the same object as `before`.
   *Example:* `step("start", { status: "idle" }, { status: "loading" })` prints `start: idle -> loading` and returns the loading state.
   *Why it exists:* every move needs the same print line. `step` writes it once, so you do not repeat it 8 times.
   *Help:* README, "Print one line per move: the `step` helper" (the same helper, with parcels).

4. Sequence 1. Declare `let state: RequestState = { status: "idle" };`. Run these moves in order. After each move, save the result back into `state`, like `state = step("start", state, start(state));`
   - `start`
   - `succeed` with `["a", "b"]`
   - `start`

   Then print `---`. (This prints 3 lines, then `---`.)

5. Sequence 2. Set `state` back to `{ status: "idle" }`. Run these moves in order, saving each result back into `state`:
   - `succeed` with `["x"]`
   - `start`
   - `fail` with `"timeout"`
   - `start`
   - `succeed` with `["x", "y", "z"]`

   Then print `---`, then `Final: <label(state)>`. (This prints 5 lines, then `---`, then `Final: ...`.)

6. Use `filter` with an inline guard (`(s): s is SuccessState => ...`) on `timeline`. Make one list of the success states and one list of the error states. Print `Successes: <how many successes>`. Then print `Error messages: <the messages of the error states, joined with ", ">`.
   *Help:* README, "Pick out one variant from a list".

**Expected output**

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

**Check yourself**
- [ ] The output matches exactly, and `tsc` shows no errors.
- [ ] Change the `fail` message in Sequence 2 to `"offline"`. Only the `fail` line and the `start` line after it change (`error (offline)`). Change it back afterwards.
- [ ] Your moves never change the object they receive. They return a new object or the same one.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend the state machine

Add each challenge **at the bottom of `day57.ts`**, using the same types, `state` and `timeline`, unless a challenge says otherwise. The output appears after the project output.

## Challenge 1: Reset
**Goal:** Write a fourth move.
**Requirements:** Write `reset(state)`. It is allowed from `success` or `error` and gives `{ status: "idle" }`. From any other state it returns the same object. After the project output, run `state = step("reset", state, reset(state));` twice. (`state` is `success (3 items)` at that point.)
**Expected output** (after `Error messages: timeout, offline`):
```
reset: success (3 items) -> idle
reset: idle -> idle (ignored)
```
<details><summary>Hint 1</summary>It has the same shape as `start`, with different statuses.</details>
<details><summary>Hint 2</summary>Shape: `if (state.status === "..." || state.status === "...") { return ...; } return state;`</details>

## Challenge 2: Count each status
**Goal:** Count states in a loop.
**Requirements:** (README, "Count how many of each status" shows this pattern.) Count how many states in `timeline` have each status. Print one line: `idle: <n>, loading: <n>, success: <n>, error: <n>`.
**Expected output** (after Challenge 1):
```
idle: 0, loading: 2, success: 1, error: 2
```
<details><summary>Hint 1</summary>Four counters, and one chain of `if / else if` inside a `for...of` loop. The last branch can be a plain `else`.</details>
<details><summary>Hint 2</summary>Print with a template string, like `idle: ${idle}, loading: ...`.</details>

## Challenge 3 (stretch): Total items
**Goal:** Pass one specific state type to a helper.
**Requirements:** (README, "Loop, check, then call a helper that needs one variant" shows this pattern.) Write `countItems(state: SuccessState): number`, which returns how many items a success state has. Write `totalItems(states: RequestState[]): number`, which adds the counts of all success states in the list, using `countItems`. Print `Total items: <total>` for `timeline`.
**Expected output** (after Challenge 2):
```
Total items: 3
```
<details><summary>Hint 1</summary>Inside `totalItems`, use a loop and an `if` on the status. Then it is safe to call `countItems`.</details>
<details><summary>Hint 2</summary>The only success state in `timeline` has 3 items.</details>

## Challenge 4 (mini boss, stretch): Ticket workflow
**Goal:** Write moves for a brand-new set of states.
**Requirements:** In the same file, define:

```ts
type Ticket =
  | { status: "open" }
  | { status: "assigned"; assignee: string }
  | { status: "closed"; resolution: string };
```

Write `ticketLabel(ticket)`: `open`, `assigned to <name>`, or `closed: <resolution>`. Write `assignTicket(ticket, name)`, allowed only from `open`. Write `closeTicket(ticket, resolution)`, allowed only from `assigned`. A move that is not allowed returns the same ticket. Do not name a function `close`: that name already exists in the browser type definitions and `tsc` reports an error.

Start with an open ticket and print its label. Then assign it to `"Ana"`, close it with `"fixed"`, and try to assign it to `"Ben"`. Print the label after each step. (This prints 4 lines.)
**Expected output** (after Challenge 3):
```
open
assigned to Ana
closed: fixed
closed: fixed
```
<details><summary>Hint 1</summary>Each move has one rule: which status it accepts. For every other status, return what you received.</details>
<details><summary>Hint 2</summary>Shape: `function assignTicket(t: Ticket, name: string): Ticket { if (t.status === "...") { return ...; } return t; }`</details>

## When you finish
Paste your code and output here for review.
