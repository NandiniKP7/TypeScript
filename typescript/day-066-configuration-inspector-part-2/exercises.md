# Day 66 Exercises: Open Any Drawer 🗄️ — Object Utility Methods, Part 2

**Time:** 30 minutes. **Core:** the project and Challenges 1-2. Challenges 3-4 are stretch: do them if you have time, or carry them to the next day.

## What you are learning today, and why

**Concept:** bracket notation (`config["port"]`) lets you choose a property **while the program runs**, with a variable. You also learn dictionaries (an object with any text keys), what happens when a key is missing, and how to compare two objects setting by setting.

**Why it matters at work:** settings, environment variables and form fields are often chosen by name at run time. If you can read, compare and count them by name, you can write one loop instead of ten copies of the same code.

## Before you start

Create `day66.ts` in your `ts-days` folder (a new file). Run it with `npx tsx day66.ts` and check types with `npx tsc --noEmit --strict day66.ts`. Today's project continues the configuration inspector from Day 65, with the same settings, but it is a new file, so copy the data below exactly:

```ts
type Config = {
  appName: string;
  host: string;
  port: number;
  debug: boolean;
  retries: number;
  secure: boolean;
};

type SettingName =
  | "appName"
  | "host"
  | "port"
  | "debug"
  | "retries"
  | "secure";

const defaults: Config = {
  appName: "Portal",
  host: "localhost",
  port: 80,
  debug: false,
  retries: 1,
  secure: false,
};

const current: Config = {
  appName: "Portal",
  host: "localhost",
  port: 8080,
  debug: true,
  retries: 3,
  secure: false,
};

const names: SettingName[] = ["appName", "host", "port", "debug", "retries", "secure"];
```

`names` lists the six setting names in the type `SettingName`, so you can loop over it and use each name to read a `Config`.

## Today's project: Configuration inspector, part 2

**What it does:** compares `current` with `defaults` and lists what changed, then looks up environment variables in a dictionary.

**Requirements**
1. Print the line `Settings changed from defaults:`.
2. Loop over `names`. For each setting whose value in `current` differs from `defaults`, print `  <name>: <default> -> <current>` (two spaces at the start).
   ```
   INPUT:  name "port"    (defaults 80, current 8080)    OUTPUT: "  port: 80 -> 8080"
   INPUT:  name "host"    (both "localhost")              OUTPUT: nothing is printed
   ```
   *Help:* README, "Loop over the names to compare two objects".
3. After the loop print `Changed: <changed> of <total>`, where the total is the number of names.
   *Help:* README, "Loop over the names to compare two objects".
4. Make a dictionary type `Environment` (text keys, text values) and a variable `env` that starts as `{ PORT: "9090", DEBUG: "false" }`. Then add the key `MODE` with the value `"test"` using bracket notation.
   *Help:* README, "Dictionaries: any text key, one type of value".
5. Print `Environment overrides:`, then one line for each of `PORT`, `HOST`, `DEBUG`, `MODE` (in that order): `  <name> = <value>`, or `  <name> = (not set)` if `env` has no such key.
   ```
   INPUT:  "PORT"    OUTPUT: "  PORT = 9090"
   INPUT:  "HOST"    OUTPUT: "  HOST = (not set)"
   ```
   *Help:* README, "Reading a key that is not there".
6. Print `Variables set: <number of keys in env>`.
   ```
   INPUT:  env = { PORT: "9090", DEBUG: "false", MODE: "test" }    OUTPUT: "Variables set: 3"
   ```
   *Help:* README, "Dictionaries: any text key, one type of value" (`Object.keys(...).length`).
7. Do not type any counts or values by hand.

**Expected output** (for the data above)

```
Settings changed from defaults:
  port: 80 -> 8080
  debug: false -> true
  retries: 1 -> 3
Changed: 3 of 6
Environment overrides:
  PORT = 9090
  HOST = (not set)
  DEBUG = false
  MODE = test
Variables set: 3
```

**Check yourself**
- [ ] The output matches exactly, including the two spaces before each indented line.
- [ ] Change `secure` in `current` to `true`. A line `  secure: false -> true` appears and the count becomes `Changed: 4 of 6`. Change it back afterwards.
- [ ] Add `HOST: "example.com"` to `env`. The line becomes `  HOST = example.com` and `Variables set: 4`. Remove it afterwards.
- [ ] `tsc` shows no errors (the key variable has the type `SettingName`, not `string`).

**Build it yourself first.** Use today's `README.md` as your reference. If you are stuck for 15 minutes, open `project-walkthrough.md`.

Open a hint only after 10 minutes of trying.

## Challenges: extend the inspector

Add each challenge at the bottom of `day66.ts`, after the `Variables set:` line, and use the same data. The output of each challenge appears after the project output.

## Challenge 1: Read any setting
**Goal:** Read a property with a variable key inside a function. (README, "A function that reads any stat" shows this pattern.)
**Requirements:** Write `readSetting(c: Config, name: SettingName)` that returns the value of that setting. Print `Current port: <value>`, `Default port: <value>` and `Current appName: <value>` by calling it with `current`, `defaults` and `current`.
```
INPUT:  readSetting(current, "port")       OUTPUT: 8080
INPUT:  readSetting(defaults, "port")      OUTPUT: 80
INPUT:  readSetting(current, "appName")    OUTPUT: "Portal"
```
**Expected output:**
```
Current port: 8080
Default port: 80
Current appName: Portal
```
<details><summary>Hint 1</summary>The function body is one lookup. Which variable holds the property name?</details>
<details><summary>Hint 2</summary>Shape: `function readSetting(c: Config, name: SettingName): string | number | boolean { return ...[...]; }`. The return type is a union, because the settings have different types.</details>

## Challenge 2: Fallback values
**Goal:** Use a dictionary value, or a fallback when the key is missing. (README, "Reading a key that is not there" shows this pattern.)
**Requirements:** Print three lines. Host is the value of `HOST` in `env`, or `current.host` if it is not set. Mode is `MODE`, or `"dev"`. Log level is `LOG`, or `"info"`.
```
INPUT:  env["HOST"] missing, current.host is "localhost"    OUTPUT: "localhost"
INPUT:  env["MODE"] is "test"                                OUTPUT: "test"
INPUT:  env["LOG"] missing, fallback "info"                  OUTPUT: "info"
```
**Expected output:**
```
Effective host: localhost
Effective mode: test
Effective log level: info
```
<details><summary>Hint 1</summary>A missing key gives `undefined`. Which operator replaces `undefined` with another value?</details>
<details><summary>Hint 2</summary>Shape: `const host: string = env["HOST"] ?? ...;`</details>

## Challenge 3 (stretch): Count the setting types
**Goal:** Build a dictionary of counts from the data. (README, "Count things into a dictionary" shows this pattern.)
**Requirements:** Loop over `names`. For each value in `current` find its `typeof` text. Count how many settings there are of each type in a dictionary, and print it with a single `console.log`.
```
INPUT:  typeof current["port"]    OUTPUT: "number"
INPUT:  all six settings          OUTPUT: { string: 2, number: 2, boolean: 2 }
```
**Expected output:**
```
{ string: 2, number: 2, boolean: 2 }
```
<details><summary>Hint 1</summary>Start with an empty dictionary whose values are numbers. For each setting, what is its type text? Add 1 to the count of that text.</details>
<details><summary>Hint 2</summary>Shape: `const t: string = typeof current[name];` then `counts[t] = (counts[t] ?? ...) + ...;`</details>

## Challenge 4 (mini boss, stretch): Record the changes
**Goal:** Combine the comparison, a new dictionary and an indexed access type. (README, "Loop over the names to compare two objects", "Save a note for each change" and "Indexed access types" show these patterns.)
**Requirements:**
1. Build a dictionary `changes` (text keys, text values) that holds, for each changed setting, the text `<default> -> <current>` under the setting name.
2. Declare `const newPort: Config["port"] = current.port;`.
3. Print `Recorded changes: <number of keys in changes>`, then `port: <value in changes, or "unchanged">`, then the same for `secure`, then `newPort + 1 = <newPort + 1>`.
```
INPUT:  changes["port"]      OUTPUT: "80 -> 8080"
INPUT:  changes["secure"]    OUTPUT: undefined, so print "unchanged"
```

**Expected output:**
```
Recorded changes: 3
port: 80 -> 8080
secure: unchanged
newPort + 1 = 8081
```
<details><summary>Hint 1</summary>Loop over `names` again. When do you store a text in `changes`? What does `changes["secure"]` give if you never stored it?</details>
<details><summary>Hint 2</summary>Shape: ``changes[name] = `${...} -> ${...}`;`` inside the `if`, and `changes["port"] ?? "..."` when printing.</details>

## When you finish
Paste your `day66.ts` and its output here for review.
