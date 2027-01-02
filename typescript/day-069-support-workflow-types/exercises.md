# Day 69 Exercises: Give It a Name 🎫 — Type Aliases Beyond Functions

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** a `type` alias gives a name to **any** type: a number, a union, a function, a tuple (a list with a fixed size), or two object types joined with `&`. You also learn when to pick `type` and when to pick `interface`.

**Why it matters at work:** `userId: UserId` tells the reader far more than `userId: number`, and a union of exact words (`"low" | "high"`) lets the compiler reject typos. One name, defined once, is used everywhere.

## Before you start

Create `day69.ts` in your `ts-days` folder. Run it with `npx tsx day69.ts` and check types with `npx tsc --noEmit --strict day69.ts`.

Start your file with the types from requirement 1 below. Then copy this data below them. Until you define the types, `tsc` shows an error (`Cannot find name 'Ticket'`). That is expected.

```ts
// ERROR until you define the types from requirement 1
const tickets: Ticket[] = [
  { id: 1, title: "Login fails", priority: "high", reporter: { name: "Ana", email: "ana@mail.com" } },
  { id: 2, title: "Typo on page", priority: "low", reporter: { name: "Ben", email: "ben@mail.com" } },
  { id: 3, title: "Slow search", priority: "medium", reporter: { name: "Cara", email: "cara@mail.com" } },
];
```

## Today's project: Support workflow types

**What it does:** defines the types of a small support workflow, then uses each of them in a short program.

**Requirements**
1. Define these types, with exactly these names:
   - `type TicketId = number;`
   - `type Priority` that allows only `"low"`, `"medium"` and `"high"`.
   - `type Reference` that is a `string` or a `number`.
   - `type TimeWindow` that is a tuple of two numbers.
   - `interface Reporter` with `name` and `email` (both text).
   - `interface Agent` that extends `Reporter` and adds `team` (text).
   - `type Ticket` with `id: TicketId`, `title`, `priority: Priority` and `reporter: Reporter`.
   - `type AssignedTicket` that is a `Ticket` plus `agent: Agent`, built with `&`.
   - `type TicketPrinter`, a function type that takes a `Ticket` and returns text.

   *Help:* README, "An alias is a name for any type", "A union alias, and a limited set of words", "A function alias", "A tuple alias" and "Combine types with `&`".
2. Make `shortLine` of type `TicketPrinter`. It returns `#<id> [<priority>] <title> - <reporter name>`. Print it for every ticket.
   ```
   INPUT:  { id: 1, title: "Login fails", priority: "high", reporter: { name: "Ana", ... } }
   OUTPUT: "#1 [high] Login fails - Ana"
   ```
   *Help:* README, "A function alias".
3. Write `refText(ref: Reference): string`. A number gives `ticket number <n>`, a string gives `ticket code <text>`. Print `refText(2)` and `refText("T-3")`.
   ```
   INPUT:  2         OUTPUT: "ticket number 2"
   INPUT:  "T-3"     OUTPUT: "ticket code T-3"
   ```
   *Help:* README, "A union alias, and a limited set of words".
4. Create `agent`: Dan, `dan@help.com`, team Support. Make an `AssignedTicket` from the first ticket and this agent. Print `<title> is handled by <agent name> (<team>)`.
   ```
   INPUT:  the first ticket and agent Dan (Support)
   OUTPUT: "Login fails is handled by Dan (Support)"
   ```
   *Help:* README, "Combine types with `&`".
5. Make `businessHours` of type `TimeWindow` with the value `[9, 17]`. Write `isOpen(hour: number, window: TimeWindow): boolean`: true from the first hour up to, but not including, the last. Print `Open at 10: <result>` and `Open at 18: <result>`.
   ```
   INPUT:  isOpen(10, [9, 17])    OUTPUT: true
   INPUT:  isOpen(17, [9, 17])    OUTPUT: false   (the last hour is not included)
   INPUT:  isOpen(18, [9, 17])    OUTPUT: false
   ```
   *Help:* README, "A tuple alias".

**Expected output** (for the data above)

```
#1 [high] Login fails - Ana
#2 [low] Typo on page - Ben
#3 [medium] Slow search - Cara
ticket number 2
ticket code T-3
Login fails is handled by Dan (Support)
Open at 10: true
Open at 18: false
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] Change one priority to `"urgent"`. `tsc` reports that `"urgent"` is not assignable to `Priority`. Change it back.
- [ ] Change the hours to `[8, 20]`. `Open at 18:` now prints `true`. Change it back.
- [ ] `tsc` shows no errors.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend the workflow

Add each challenge at the bottom of `day69.ts`, after the `Open at 18:` line, and use the same `tickets` and types. The output of each challenge appears after the project output.

## Challenge 1: Tickets by priority
**Goal:** Use the `Priority` alias as a parameter type. (README, "Using an alias as a parameter" shows this pattern.)
**Requirements:** Write `byPriority(list: Ticket[], p: Priority): Ticket[]`. For the priorities `high`, `medium`, `low` (in that order, in a `Priority[]`), print `<priority>: <titles joined by ", ">`.
```
INPUT:  byPriority(tickets, "high")      OUTPUT: a list with the ticket "Login fails"
INPUT:  byPriority(tickets, "low")       OUTPUT: a list with the ticket "Typo on page"
```
**Expected output:**
```
high: Login fails
medium: Slow search
low: Typo on page
```
<details><summary>Hint 1</summary>The function keeps only the tickets whose priority equals the one passed in. Which list method keeps items that pass a test?</details>
<details><summary>Hint 2</summary>The list of priorities needs the annotation `Priority[]`, otherwise its items are plain `string`. Shape: `const order: Priority[] = [...];` then `for (const p of order) { ... byPriority(tickets, p) ... }`.</details>

## Challenge 2: Ticket status
**Goal:** A literal union and `&` together. (README, "Combine types with `&`" shows this pattern.)
**Requirements:** Define `type Status` (`"open"` or `"closed"`) and `type StatusTicket` (a `Ticket` plus `status: Status`). Write `withStatus(t: Ticket, status: Status): StatusTicket` that copies the ticket and adds the status. Make a `StatusTicket[]` from the three tickets with the statuses open, closed, open. Print `#<id> <title>: <status>` for each.
```
INPUT:  withStatus(first ticket, "open")
OUTPUT: the first ticket, plus status: "open"
```
**Expected output:**
```
#1 Login fails: open
#2 Typo on page: closed
#3 Slow search: open
```
<details><summary>Hint 1</summary>The new value is built from the ticket and one more property. Which syntax copies all properties of an object?</details>
<details><summary>Hint 2</summary>Shape: `return { ...t, status: ... };`. To make the list, call `withStatus` for each ticket, for example `withStatus(tickets[0], "open")`.</details>

## Challenge 3 (stretch): A second printer
**Goal:** Pass a function typed with an alias to another function. (README, "A function alias" shows this pattern.)
**Requirements:** Make `longLine` of type `TicketPrinter`, returning `Ticket <id>: <title> (<priority>) reported by <reporter name> <<email>>`. Write `printAll(list: Ticket[], printer: TicketPrinter): void` that prints one line per ticket using the given printer. Call `printAll(tickets, longLine)`.
```
INPUT:  the first ticket
OUTPUT: "Ticket 1: Login fails (high) reported by Ana <ana@mail.com>"
```
**Expected output:**
```
Ticket 1: Login fails (high) reported by Ana <ana@mail.com>
Ticket 2: Typo on page (low) reported by Ben <ben@mail.com>
Ticket 3: Slow search (medium) reported by Cara <cara@mail.com>
```
<details><summary>Hint 1</summary>`printAll` loops over the list. What does it do with each ticket and the function it received?</details>
<details><summary>Hint 2</summary>Shape: `function printAll(list: Ticket[], printer: TicketPrinter): void { for (const t of list) { console.log(...); } }`.</details>

## Challenge 4 (mini boss, stretch): Who is on duty
**Goal:** Tuple aliases inside tuples, using `isOpen` again. (README, "A tuple alias" shows a tuple inside a tuple.)
**Requirements:** Define `type Shift = [string, TimeWindow]`. Make `shifts: Shift[]` with Dan from 9 to 13 and Eve from 13 to 17. Write `onDuty(hour: number, list: Shift[]): string` that returns the name of the person whose window contains the hour (use `isOpen`), or `"nobody"`. Print `At <hour>: <name>` for the hours 10, 14 and 18.
```
INPUT:  onDuty(10, shifts)    OUTPUT: "Dan"
INPUT:  onDuty(13, shifts)    OUTPUT: "Eve"    (Dan's window ends at 13, not included)
INPUT:  onDuty(18, shifts)    OUTPUT: "nobody"
```
**Expected output:**
```
At 10: Dan
At 14: Eve
At 18: nobody
```
<details><summary>Hint 1</summary>Loop over the shifts. Which position of a shift holds the name, and which holds the window?</details>
<details><summary>Hint 2</summary>Shape: `for (const shift of list) { if (isOpen(hour, shift[1])) { return ...; } }`. After the loop, return `"nobody"`.</details>

## When you finish
Paste your `day69.ts` and its output here for review.
