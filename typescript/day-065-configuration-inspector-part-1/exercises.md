# Day 65 Exercises: Peek Inside the Box 🔍 — Object Utility Methods, Part 1

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** `Object.keys`, `Object.values` and `Object.entries` turn the properties of an object into arrays, so you can go through **all** the properties without writing their names. Entries give you each key together with its value.

**Why it matters at work:** settings, form data and API replies are objects whose properties you often do not know in advance. These three methods let you list, count, check and total them in a loop.

## Before you start

Create `day65.ts` in your `ts-days` folder (a new file). Run it with `npx tsx day65.ts` and check types with `npx tsc --noEmit --strict day65.ts`.

Start your file with this data. Copy it exactly:

```ts
const config = {
  appName: "Portal",
  host: "localhost",
  port: 8080,
  debug: true,
  retries: 3,
  secure: false,
};
```

## Today's project: Configuration inspector, part 1

**What it does:** inspects the `config` object without naming its properties: it lists the keys, shows each setting with its type, lists the flags that are on and adds up the number settings.

**Requirements**
1. Print `Keys: <all keys joined with ", ">`.
   ```
   INPUT:  config     OUTPUT: Keys: appName, host, port, debug, retries, secure
   ```
   *Help:* README, "`Object.keys`: the names of the properties".
2. Print `Number of settings: <count>`.
   ```
   INPUT:  config     OUTPUT: Number of settings: 6
   ```
   *Help:* README, "`Object.keys`: the names of the properties".
3. For every setting print `<key> = <value> (<type>)`, where `<type>` is the word given by `typeof` the value. Use the order of the object.
   ```
   INPUT:  ["port", 8080]      OUTPUT: port = 8080 (number)
   INPUT:  ["secure", false]   OUTPUT: secure = false (boolean)
   ```
   *Help:* README, "Check the type of each value" (the first example prints `key = value (type)`).
4. Print `Enabled flags: <keys whose value is exactly true, joined with ", ">`.
   ```
   INPUT:  config (only debug is true)     OUTPUT: Enabled flags: debug
   ```
   *Help:* README, "Collect the keys that match a condition".
5. Print `Sum of number settings: <sum>`, adding only the values that are numbers.
   ```
   INPUT:  numbers 8080 and 3 (the text and flags are skipped)     OUTPUT: Sum of number settings: 8083
   ```
   *Help:* README, "Check the type of each value" (the second example adds only the numbers).
6. Do not write any property name of `config` in your code below the data (no `config.port`).

**Expected output** (for the data above)

```
Keys: appName, host, port, debug, retries, secure
Number of settings: 6
appName = Portal (string)
host = localhost (string)
port = 8080 (number)
debug = true (boolean)
retries = 3 (number)
secure = false (boolean)
Enabled flags: debug
Sum of number settings: 8083
```

**Check yourself**
- [ ] The output matches exactly.
- [ ] `npx tsc --noEmit --strict day65.ts` shows no errors.
- [ ] Add `timeout: 30,` to `config`. `Number of settings` becomes 7, a new line appears in the list, and the sum becomes 8113. Remove it afterwards.
- [ ] Set `secure` to `true`. The enabled flags become `debug, secure`. Change it back.

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend your inspector

Add each challenge **at the bottom of `day65.ts`**, after the `Sum of number settings:` line. Use the same `config` unless a challenge gives its own data. The output of each challenge appears after the project output.

## Challenge 1: Disabled flags
**Goal:** The other side of the flag check. (README, "Collect the keys that match a condition" shows this pattern.)
**Requirements:** Print `Disabled flags: <keys whose value is exactly false, joined with ", ">`.
```
INPUT:  config (only secure is false)     OUTPUT: Disabled flags: secure
```
**Expected output** (after `Sum of number settings: 8083`):
```
Disabled flags: secure
```
<details><summary>Hint 1</summary>It is the same loop as the enabled flags, with a different comparison.</details>
<details><summary>Hint 2</summary>Shape: `const off: string[] = [];`, then `for (const entry of Object.entries(config)) { if (entry[1] === ...) { off.push(...); } }`, then `join(", ")`.</details>

## Challenge 2: One-line summary
**Goal:** Turn entries into text. (README, "Turn entries into text" shows this pattern.)
**Requirements:** Print all settings on one line as `key=value` pairs separated by `; `.
```
INPUT:  ["host", "localhost"] and ["port", 8080]     OUTPUT: pieces "host=localhost" and "port=8080"
```
**Expected output** (after the Challenge 1 line):
```
appName=Portal; host=localhost; port=8080; debug=true; retries=3; secure=false
```
<details><summary>Hint 1</summary>First make an array of strings, one per entry, then join them.</details>
<details><summary>Hint 2</summary>Shape: `Object.entries(config).map((entry) => ...)`, where `...` is a template literal with the key, an `=` sign and the value. Then `.join("; ")`.</details>

## Challenge 3 (stretch): Stock report
**Goal:** `Object.entries` with a condition. This challenge uses its own data. (README, "Turn entries into text" shows this pattern.)
**Requirements:** For `const stock = { pens: 12, lamps: 0, desks: 3, chairs: 0 };` print each item as `<name>: <n> left`, or `<name>: sold out` when the count is 0.
```
INPUT:  ["pens", 12]     OUTPUT: pens: 12 left
INPUT:  ["lamps", 0]     OUTPUT: lamps: sold out
```
**Expected output** (after the Challenge 2 line):
```
pens: 12 left
lamps: sold out
desks: 3 left
chairs: sold out
```
<details><summary>Hint 1</summary>`Object.entries` gives one pair (name and count) per round.</details>
<details><summary>Hint 2</summary>Shape: `for (const entry of Object.entries(stock)) { if (entry[1] === 0) { ... } else { ... } }`. The name is `entry[0]`, the count is `entry[1]`.</details>

## Challenge 4 (mini boss, stretch): Profile scanner
**Goal:** Sort the entries of a mixed object by value type. This challenge uses its own data. (README, "Sort the entries by the type of the value" shows this pattern.)
**Requirements:** For `const profile = { name: "Ana", age: 31, admin: true, city: "Oslo", active: false, level: 4 };` print the keys whose value is text, the sum of the number values, and the keys of flags that are `true`.
```
INPUT:  profile (text: name, city; numbers: 31 and 4; true flag: admin)
OUTPUT: Text keys: name, city
        Number sum: 35
        True flags: admin
```
**Expected output** (after the Challenge 3 lines):
```
Text keys: name, city
Number sum: 35
True flags: admin
```
<details><summary>Hint 1</summary>You need three collectors before the loop: a list for text keys, a list for flags, and a running sum that starts at 0.</details>
<details><summary>Hint 2</summary>Shape: inside the loop, `if (typeof entry[1] === "string") { ... } else if (typeof entry[1] === "number") { ... } else if (entry[1] === true) { ... }`.</details>
<details><summary>Hint 3</summary>For flags, check `entry[1] === true` so `active: false` is not included.</details>

## When you finish
Paste your `day65.ts` and its output here for review.
