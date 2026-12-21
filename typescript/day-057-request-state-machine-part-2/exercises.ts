# Day 57 Exercises

## Today's project

The second part of the request state machine. The four variants are named types. Three transitions (`start`, `succeed`, `fail`) move a request from one state to the next, and ignore a move that does not apply. A helper `step` prints each move. The program runs two sequences, then filters a list of states. Transition rules: `start` works from `idle` or `error`; `succeed` and `fail` work only from `loading`. Any other call changes nothing (the line ends with `(ignored)`). It prints:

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

The sequences: first `start`, `succeed` with `["a", "b"]`, `start`. Second: starting from `idle`, `succeed` with `["x"]`, `start`, `fail` with `"timeout"`, `start`, `succeed` with `["x", "y", "z"]`. The list for the last two lines is `loading`, `error "timeout"`, `loading`, `success ["x","y","z"]`, `error "offline"`.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenge 1: Ticket Workflow
**Goal:** Write transitions for a new union.
**Requirements:** Define `Ticket` as `{ status: "open" } | { status: "assigned"; assignee: string } | { status: "closed"; resolution: string }`. Write `label(ticket)` (`open`, `assigned to <name>`, `closed: <resolution>`), `assign(ticket, name)` (works only from `open`) and `close(ticket, resolution)` (works only from `assigned`). Start with an open ticket, print its label, then assign it to `"Ana"`, close it with `"fixed"`, and try to assign it to `"Ben"`. Print the label after each step.
**Expected output:**
```
open
assigned to Ana
closed: fixed
closed: fixed
```
<details><summary>Hint 1</summary>Each transition has one rule: which status it accepts. In every other case, it gives back what it received.</details>
<details><summary>Hint 2</summary>A transition takes the ticket and returns a `Ticket`. Check the current `status`, return a new object only when the rule allows it.</details>
<details><summary>Hint 3</summary>`function assign(t: Ticket, name: string): Ticket { if (t.status === "open") { return { status: "assigned", assignee: name }; } return t; }`</details>

## Challenge 2: Only the Errors
**Goal:** Filter one variant.
**Requirements:** Use this list and the `ErrorState` type. Keep only the error states with `filter`, and print how many there are and their messages.
```ts
type ErrorState = { status: "error"; message: string };
const list: RequestState[] = [
  { status: "idle" },
  { status: "error", message: "timeout" },
  { status: "success", items: ["a", "b"] },
  { status: "loading" },
  { status: "error", message: "offline" },
  { status: "success", items: ["c", "d", "e"] },
  { status: "loading" },
];
```
**Expected output:**
```
Errors: 2
Messages: timeout, offline
```
<details><summary>Hint 1</summary>`filter` can take a function that is a guard. Its return type names the variant you keep.</details>
<details><summary>Hint 2</summary>The inline form is `(item): item is ErrorState => ...`. The part after `=>` is a comparison on `status`.</details>

## Challenge 3 (stretch): Count Each Status
**Goal:** Count variants in a loop.
**Requirements:** Using the same list, count how many states have each status and print one line.
**Expected output:**
```
idle: 1, loading: 2, success: 2, error: 2
```
<details><summary>Hint 1</summary>Four counters, and one chain of checks inside a loop. The last branch can be a plain `else`.</details>
<details><summary>Hint 2</summary>Print with a template text such as `idle: ${idle}, loading: ...`.</details>

## Challenge 4 (stretch): Total Items
**Goal:** Pass a named variant to a helper.
**Requirements:** Define `SuccessState`. Write `countItems(state: SuccessState): number`. Write `totalItems(states: RequestState[]): number` that adds the counts of all success states, using `countItems`. Print the total for the same list.
**Expected output:**
```
5
```
<details><summary>Hint 1</summary>Inside `totalItems`, a loop and an `if` on the status let you call `countItems` safely.</details>
<details><summary>Hint 2</summary>The success states have 2 and 3 items.</details>

## When you finish
Paste your code and output here for review.
