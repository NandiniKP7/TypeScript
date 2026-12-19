# Day 55: External User Validator (Part 3): Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
Eight JSON texts arrive from outside. The program parses each one, checks it against a `User`, and reports either the user or the reasons for rejection. It prints:

```
#1 valid: Ana (admin) from Oslo, phone 555-0101
#2 valid: Ben (member) from Rome, phone none
#3 rejected: role must be admin or member
#4 rejected: not valid JSON
#5 rejected: address must have a city
#6 rejected: name must be non-empty text
#7 rejected: phone must be text
#8 rejected: not an object
Valid: 2 Rejected: 6
Cities: Oslo, Rome
Admins: 1
```

## Build it step by step

### Step 1: Types and data
**Type this:**
```ts
type Role = "admin" | "member";
type User = {
  name: string;
  role: Role;
  address: { city: string };
  phone?: string;
};

const texts: string[] = [
  '{"name":"Ana","role":"admin","address":{"city":"Oslo"},"phone":"555-0101"}',
  '{"name":"Ben","role":"member","address":{"city":"Rome"}}',
  '{"name":"Cara","role":"owner","address":{"city":"Lima"}}',
  "not json",
  '{"name":"Dan","role":"member"}',
  '{"name":"","role":"admin","address":{"city":"Kyiv"}}',
  '{"name":"Eve","role":"member","address":{"city":"Cairo"},"phone":123}',
  "42",
];
```
**You should see:** nothing yet.
**Why:** The data is text. `phone?` means the property may be missing.

### Step 2: Small guards
**Type this:**
```ts
function isObject(value: unknown): value is object {
  return typeof value === "object" && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isRole(value: unknown): value is Role {
  return value === "admin" || value === "member";
}
```
**You should see:** nothing yet.
**Why:** These are the reusable pieces.

### Step 3: Collect the problems
**Type this:**
```ts
function checkUser(value: unknown): string[] {
  if (!isObject(value)) {
    return ["not an object"];
  }
  const problems: string[] = [];
  if (!("name" in value) || !isNonEmptyString(value.name)) {
    problems.push("name must be non-empty text");
  }
  if (!("role" in value) || !isRole(value.role)) {
    problems.push("role must be admin or member");
  }
  if (
    !("address" in value) || !isObject(value.address) ||
    !("city" in value.address) || !isNonEmptyString(value.address.city)
  ) {
    problems.push("address must have a city");
  }
  if ("phone" in value && typeof value.phone !== "string") {
    problems.push("phone must be text");
  }
  return problems;
}
```
**You should see:** nothing yet.
**Why:** One `if` per rule. A rule that fails adds a message. The phone rule applies only when `phone` is present.

### Step 4: The guard
**Type this:**
```ts
function isUser(value: unknown): value is User {
  return checkUser(value).length === 0;
}
```
**You should see:** nothing yet.
**Why:** A value is a `User` exactly when it has no problems. The rules live in `checkUser` only.

### Step 5: Parse safely
**Type this:**
```ts
function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (error) {
    return undefined;
  }
}
```
**You should see:** nothing yet.
**Why:** `JSON.parse` throws on bad text. The function turns that into `undefined`. Valid JSON never produces `undefined`, so it can mean "failed".

### Step 6: Process each text
**Type this:**
```ts
const users: User[] = [];
let rejected = 0;

for (let i = 0; i < texts.length; i++) {
  const data = parseJson(texts[i]);
  if (data === undefined) {
    console.log(`#${i + 1} rejected: not valid JSON`);
    rejected++;
  } else if (isUser(data)) {
    console.log(`#${i + 1} valid: ${data.name} (${data.role}) from ${data.address.city}, phone ${data.phone ?? "none"}`);
    users.push(data);
  } else {
    console.log(`#${i + 1} rejected: ${checkUser(data).join("; ")}`);
    rejected++;
  }
}
```
**You should see:** the eight lines from the top of this page.
**Why:** Three outcomes: not JSON, a valid user, or JSON with problems. `data.phone ?? "none"` (day 43) supplies a default.

### Step 7: Summary
**Type this:**
```ts
console.log("Valid:", users.length, "Rejected:", rejected);
console.log("Cities:", users.map((u) => u.address.city).join(", "));
console.log("Admins:", users.filter((u) => u.role === "admin").length);
```
**You should see:**
```
Valid: 2 Rejected: 6
Cities: Oslo, Rome
Admins: 1
```
**Why:** `users` is a trusted `User[]`.

## Check yourself
Run `npx tsx day55.ts` and `npx tsc --noEmit --strict day55.ts`. The output must match, with no compile errors.

## Recap
- Small guards, one `checkUser` with all rules, one `isUser` built on it.
- JSON text goes through `parseJson`, then the guard.

## If something breaks
- **`Property 'city' does not exist on type 'object'`:** check `"city" in value.address` before reading `value.address.city`.
- **Every line says `not valid JSON`:** a text has single quotes inside. JSON needs double quotes around names and text.
- **`phone 123` is accepted:** the phone rule is missing, or it is checked even when `phone` is absent. Use `"phone" in value && ...`.
