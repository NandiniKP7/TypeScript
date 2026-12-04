# Day 41: Typed Settings Object: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A program that holds an app's settings in one object, prints them, changes some of them and prints them again. It prints:

```
Notes v3
--- current settings ---
theme: dark
fontSize: 14
notifications: true
--- after changes ---
theme: light
fontSize: 16
notifications: false
last saved: today
```

## What you'll learn
- Letting TypeScript infer types from values
- Writing a type only where inference cannot help
- How `const` and object properties are typed

## Before you start
Create `day41.ts`. Run with `npx tsx day41.ts`.

## Build it, step by step

### Step 1: Constants with inferred types
**Type this:**
```ts
const appName = "Notes";
const version = 3;
console.log(`${appName} v${version}`);
```
**You should see:** `Notes v3`
**Why:** No types are written, but `appName` is a literal `"Notes"` and `version` is `3`. Template literals (backticks) were taught on day 11.

### Step 2: The settings object
**Type this:**
```ts
const settings = {
  theme: "dark",
  fontSize: 14,
  notifications: true,
};
```
**You should see:** nothing yet.
**Why:** TypeScript infers `{ theme: string; fontSize: number; notifications: boolean }`. Hover over `settings` in your editor to read it.

### Step 3: A function that prints the settings
**Type this:**
```ts
function printSettings(label: string): void {
  console.log(label);
  console.log("theme:", settings.theme);
  console.log("fontSize:", settings.fontSize);
  console.log("notifications:", settings.notifications);
}

printSettings("--- current settings ---");
```
**You should see:**
```
--- current settings ---
theme: dark
fontSize: 14
notifications: true
```
**Why:** The parameter `label` needs a written type, because the compiler cannot guess what callers pass. The return type `void` is written to match the style of earlier days.

### Step 4: Change the values
**Type this:**
```ts
settings.theme = "light";
settings.fontSize = settings.fontSize + 2;
settings.notifications = !settings.notifications;
```
**You should see:** nothing yet.
**Why:** Each property was widened to `string`, `number` or `boolean`, so any value of that kind is allowed. `!` flips a boolean.

### Step 5: Print again
**Type this:**
```ts
printSettings("--- after changes ---");
```
**You should see:**
```
--- after changes ---
theme: light
fontSize: 16
notifications: false
```

### Step 6: A value that has no value yet
**Type this:**
```ts
let lastSaved: string;
lastSaved = "today";
console.log("last saved:", lastSaved);
```
**You should see:** `last saved: today`
**Why:** `let lastSaved;` with no value cannot be inferred, so the type `string` is written.

## Check yourself
Run the file. The output should match the top of this page.

## Recap
- Leave types out when a value is given on the same line.
- Write them for parameters and for variables with no value yet.
- Object properties are widened, so they can change to another value of the same kind.

## If something breaks
- **`Type 'string' is not assignable to type 'number'`:** you assigned the wrong kind of value to a property. Check the value you used.
- **`Property 'x' does not exist on type`:** the object has no property with that name. Check your spelling; an object cannot gain new properties.
- **`Variable 'lastSaved' is used before being assigned`:** give it a value before you print it.
