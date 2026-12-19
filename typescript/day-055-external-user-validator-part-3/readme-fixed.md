# Day 55: Custom Type Guards (Part 3): Nested Data, Lists and Reasons

**Project today:** External user validator, part 3 (see `exercises.md`)
**Time:** 15 minutes reading, then practice

Create `day55.ts` and run it with `npx tsx day55.ts`. To see compile errors, run `npx tsc --noEmit --strict day55.ts`.

## The goal
A recipe arrives from outside as **text**. Turn it into a safe `Recipe`, and when it is bad, say **why**.

We build it in 8 small steps. Each step has the same 3 parts:
1. **Examples:** values we will test, with the answer we expect.
2. **Function:** the code that gives those answers.
3. **Try it:** calls that print the answers.

Paste the blocks **in order** into `day55.ts`. Every name is new, so nothing clashes.

## Step 0: tools (days 53 and 54)

```ts
function isObject(value: unknown): value is object {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}
```

## Step 1: a small object (`Time`)

**Examples**

| Value | Should `isTime` say |
|---|---|
| `{ minutes: 20 }` | `true` |
| `{ minutes: "20" }` (text, not a number) | `false` |
| `{}` (no minutes) | `false` |

```ts
const goodTime: unknown = { minutes: 20 };
const textTime: unknown = { minutes: "20" };
const emptyTime: unknown = {};
```

**Function**

```ts
type Time = { minutes: number };

function isTime(value: unknown): value is Time {
  return isObject(value) && "minutes" in value && isFiniteNumber(value.minutes);
}
```

**Try it**

```ts
console.log(isTime(goodTime));    // true
console.log(isTime(textTime));    // false
console.log(isTime(emptyTime));   // false
```

## Step 2: an object inside an object (a guard calls a guard)
A `Step` of the recipe has a text and a `Time` inside it.

**Examples**

| Value | Should `isStep` say | Why |
|---|---|---|
| `{ text: "Mix", time: { minutes: 5 } }` | `true` | the time passes `isTime` |
| `{ text: "Mix", time: { minutes: "5" } }` | `false` | `isTime` says no |
| `{ text: "Mix" }` | `false` | there is no time to check |

```ts
const goodStep: unknown = { text: "Mix", time: { minutes: 5 } };
const stepBadTime: unknown = { text: "Mix", time: { minutes: "5" } };
const stepNoTime: unknown = { text: "Mix" };
```

**Function**: `isStep` takes `value.time` and **hands it to `isTime`**.

```ts
type Step = { text: string; time: Time };

function isStep(value: unknown): value is Step {
  return (
    isObject(value) &&
    "text" in value && isNonEmptyString(value.text) &&
    "time" in value && isTime(value.time)
  );
}
```

**Try it**

```ts
console.log(isStep(goodStep));      // true
console.log(isStep(stepBadTime));   // false
console.log(isStep(stepNoTime));    // false
```

Each guard promises its **own** type: `isTime` promises `Time`, and `isStep` promises `Step`. Each guard has one job and can be tested alone.

## Step 3: a list of those objects

**Examples**

| Value | Should `isStepList` say | Why |
|---|---|---|
| two good steps in a list | `true` | every item passes `isStep` |
| a good step and a `5` in a list | `false` | one item fails |
| one step, not in a list | `false` | not a list |

```ts
const goodSteps: unknown = [
  { text: "Mix", time: { minutes: 5 } },
  { text: "Bake", time: { minutes: 20 } },
];
const oneBadStep: unknown = [{ text: "Mix", time: { minutes: 5 } }, 5];
const notAList: unknown = { text: "Mix", time: { minutes: 5 } };
```

**Function**: `Array.isArray` asks "is it a list?", and `every` asks "does each item pass this guard?".

```ts
function isStepList(value: unknown): value is Step[] {
  return Array.isArray(value) && value.every(isStep);
}
```

**Try it**

```ts
console.log(isStepList(goodSteps));    // true
console.log(isStepList(oneBadStep));   // false
console.log(isStepList(notAList));     // false
if (isStepList(goodSteps)) {
  console.log(goodSteps.length, goodSteps[1].text);   // 2 Bake
}
```

## Step 4: fixed words
The level can only be one of two exact texts.

**Examples**

| Value | Should `isLevel` say |
|---|---|
| `"easy"` | `true` |
| `"medium"` | `false` |
| `3` | `false` |

**Function**

```ts
type Level = "easy" | "hard";

function isLevel(value: unknown): value is Level {
  return value === "easy" || value === "hard";
}
```

**Try it**

```ts
console.log(isLevel("easy"));     // true
console.log(isLevel("medium"));   // false
console.log(isLevel(3));          // false
```

## Step 5: an optional property
A recipe may have a `tip`. If it is missing, that is fine. If it is there, it must be text.

**Examples**

| Value | Should `isTipOk` say | Why |
|---|---|---|
| `{ title: "Soup" }` | `true` | no tip, which is allowed |
| `{ title: "Soup", tip: "Salt late" }` | `true` | tip is text |
| `{ title: "Soup", tip: 5 }` | `false` | tip is there but not text |

```ts
const noTip = { title: "Soup" };
const goodTip = { title: "Soup", tip: "Salt late" };
const badTip = { title: "Soup", tip: 5 };
```

**Function**: one `if` per rule, with an early `return`.

```ts
function isTipOk(value: object): boolean {
  if (!("tip" in value)) return true;       // missing is fine
  return typeof value.tip === "string";     // present: must be text
}
```

**Try it**

```ts
console.log(isTipOk(noTip));     // true
console.log(isTipOk(goodTip));   // true
console.log(isTipOk(badTip));    // false
```

This style (one `if` per rule, return early) is easier to read than a long `&&` chain. Step 6 uses it too.

## Step 6: the whole recipe, with reasons
Now use all the small guards. A **checker** returns a list of problems. An empty list means valid. The guard just asks the checker.

**Examples**

| Value | Should `checkRecipe` give |
|---|---|
| a good recipe | `[]` |
| a bad recipe (empty title, level `"medium"`, steps `[5]`, tip `1`) | four reasons |
| `null` | `[ 'not an object' ]` |

```ts
const goodRecipe: unknown = {
  title: "Soup",
  level: "hard",
  steps: [{ text: "Boil", time: { minutes: 30 } }],
  tip: "Salt late",
};
const badRecipe: unknown = {
  title: "",
  level: "medium",
  steps: [5],
  tip: 1,
};
```

**Function**

```ts
type Recipe = {
  title: string;
  level: Level;
  steps: Step[];
  tip?: string;
};

function checkRecipe(value: unknown): string[] {
  if (!isObject(value)) return ["not an object"];
  const problems: string[] = [];
  if (!("title" in value) || !isNonEmptyString(value.title)) {
    problems.push("title must be non-empty text");
  }
  if (!("level" in value) || !isLevel(value.level)) {
    problems.push("level must be easy or