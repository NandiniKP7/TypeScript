// Day 54 Exercises: External User Validator, part 2
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day54-exercises.ts
// Type check: npx tsc --noEmit --strict day54-exercises.ts

// ============================================================
// MAIN PROJECT: External User Validator, part 2
// ============================================================
// Goal: decide which unknown values are valid users, print one
// line per value, then print the summary.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere. Values from outside are unknown.
// - A User has a name (text) and an age (number).
// - A valid user has:
//     - a name that is not empty (spaces only counts as empty)
//     - an age that is a whole number from 0 to 120
// - Extra properties on an object are fine.
// - The decision is made by one User guard.
//
// Data (copy it as real code below):
//
const incoming: unknown[] = [
  { name: "Ana", age: 31 },
  { name: "Ben" },
  null,
  "Cara",
  { name: "Dan", age: "40" },
  { name: "  ", age: 20 },
  { name: "Eve", age: 28, admin: true },
  [1, 2],
  { name: "Finn", age: -5 },
  { name: "Gus", age: 0 },
];
//
// Steps
// 1. Write the User type and the guard.
// 2. Go through the ten values in order. Print one line each:
//      valid:    #<number> valid: <name> (<age>)
//      invalid:  #<number> rejected
//    The numbers start at 1.
function ruleMarker(value: unknown): value is { name: string; age: number } {
  return (
    typeof value === "object" &&
    value != null &&
    "name" in value &&
    typeof value.name === "string" &&
    value.name.trim() != "" &&
    "age" in value &&
    typeof value.age === "number" &&
    Number.isFinite(value.age) &&
    value.age >= 0 &&
    Number.isInteger(value.age) &&
    value.age <= 120
  );
}
const valid = incoming.filter(ruleMarker);
console.log("valid:", valid.length);
console.log("invalid:", incoming.length - valid.length);
for (const p of incoming) {
  if (ruleMarker(p)) {
    console.log("valid:" + p.name + "(" + p.age + ")");
  } else {
    console.log("rejeected");
  }
}
const Names = valid.map((r) => r.name);
console.log("Names:", Names);

const Adults = valid.filter((r) => r.age >= 18);
console.log("Andults:", Adults.length);
const sum=valid.reduce((sum,r)=>sum+r.age,0)
console.log("AverageAge:" ,(sum/valid.length).toFixed(1))
// 3. Collect the valid users while you go.
// 4. After the lines, print:
//      Valid: <count> Rejected: <count>
//      Names: <names joined with ", ">
//      Adults: <how many valid users are 18 or more>
//      Average age: <average age of the valid users, one decimal>
//
// Note: "from 0 to 120" includes both 0 and 120.
//
// Expected output:
// #1 valid: Ana (31)
// #2 rejected
// #3 rejected
// #4 rejected
// #5 rejected
// #6 rejected
// #7 valid: Eve (28)
// #8 rejected
// #9 rejected
// #10 valid: Gus (0)
// Valid: 3 Rejected: 7
// Names: Ana, Eve, Gus
// Adults: 2
// Average age: 19.7

// TODO: your code here

// ============================================================
// CHALLENGE 1: Is It an Object?
// ============================================================
// Goal: write the reusable object guard.
//
// Rules
// - Write isObject(value: unknown): value is object
function isObject(value: unknown): value is object {
  return typeof value === "object" && value != null;
}
//
// - Write describe(input: unknown): string that returns
function describe(input: unknown): string {
  if (isObject(input)) {
    return "object";
  }
  return "not an object";
}
//   "object" or "not an object".
// - Print the result for {}, null, [1], "x" and 5, in that order.
//
// Expected output:
// object
// not an object
// object
// not an object
// not an object

// TODO: your code here

// ============================================================
// CHALLENGE 2: Items With a Title
// ============================================================
// Goal: write a guard for one required property and use it
// with filter.
//
// Data:
const raw: unknown[] = [
  { title: "Intro" },
  { title: 5 },
  { name: "x" },
  null,
  { title: "Setup" },
];
//
// Rules
// - Keep only the items that are objects with a title that is text.
// - Print the titles joined with ", ".
//
function objectOnly(value: unknown): value is { title: string } {
  return (
    typeof value === "object" &&
    value != null &&
    "title" in value &&
    typeof value.title === "string"
  );
}
const newObjects = raw.filter(objectOnly);

// Expected output:
// Intro, Setup

// TODO: your code here

// ============================================================
// CHALLENGE 3 (OPTIONAL STRETCH): Valid Products
// ============================================================
// Goal: write a guard for a new type.
//
// Rules
// - Type: Product has a name (text) and a price (number).
// - A valid product has a price above 0.
// - Data:
//     [{ name: "Pen", price: 3 }, { name: "Free", price: 0 },
//      { name: "Book", price: 12 }, { name: "Odd", price: "9" }, "Lamp"]
// - Print the number of valid products, then their total price.
//
// Expected output:
// 2
// 15

// TODO: your code here

// ============================================================
// CHALLENGE 4 (OPTIONAL STRETCH): Find the Missing Check
// ============================================================
// Goal: fix an incomplete guard.
//
// Rules
// - Run the old code below. It crashes.
// - Change only the guard so the output matches.
//
// Old code (keep it in comments; write your fixed version below):
//
//   type User = { name: string; age: number };
//   function isUser(value: unknown): value is User {
//     return typeof value === "object" && value !== null && "name" in value && typeof value.name === "string";
//   }
//   const items: unknown[] = [{ name: "Ana", age: 31 }, { name: "Ben" }, { name: "Cy", age: 7 }];
//   for (const item of items) {
//     if (isUser(item)) {
//       console.log(item.name, item.age.toFixed(1));
//     }
//   }
//
// Expected output:
// Ana 31.0
// Cy 7.0

// TODO: your code here
