// Day 46 Exercises: Safe Input Inspector, part 2
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day46-exercises.ts
// Type check: npx tsc --noEmit --strict day46-exercises.ts

// ============================================================
// MAIN PROJECT: Safe Input Inspector, part 2
// ============================================================
// Goal: describe lists and objects of unknown type safely, then
// count the valid people.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere. Use unknown for values you know nothing about.
// - Use this list of unknown values, in this order:
//     [1, 2, 3]
//     [1, "x"]
//     []
//     { name: "Ana", age: 30 }
//     { name: "Ben" }
//     { name: 5, age: 2 }
//     null
//     "text"
//
// ------------------------------------------------------------
// PART 1: Write inspect
// ------------------------------------------------------------
function inspect(value: unknown): string {
  if (Array.isArray(value) && value != null) {
    const items: unknown[] = value;
    if (
      items.length > 0 &&
      items.every(
        (item) =>
          typeof item === "number" && Number.isFinite(item) && item != null,
      )
    ) {
      let sum = 0;
      for (const r of items) {
        if (typeof r === "number") sum = sum + r;
      }
      return items.length + "items" + ",sum :" + sum;
    } else if (
      items.length > 0 &&
      items.every((item) => typeof item !== "number" || item != null)
    ) {
      return items.length + "not all are Numbers";
    } else if (Array.isArray(value)) {
      if (value.length == 0) {
        return "EmptyList";
      }
    }
  }
  if (
    typeof value === "object" &&
    value != null &&
    "name" in value &&
    "age" in value &&
    Number.isFinite(value.age)
  ) {
    if(typeof value.name=="string"){
    return "person" + value.name + "," + value.age;
    }
    else
    {
        return "object without a valid name";
    }
  } else if (
    typeof value === "object" &&
    value != null &&
    "name" in value 
  ) {
    if (typeof value.name == "string") {
        return value.name +"but no valid age"
      
    }
  } else if (typeof value === "string") {
    return value.length + "characters";
  } else {
    return "empty";
  }
  return "0"
}
//   Returns one line of text describing the value:
//     - a list of only numbers (not empty)
//         -> number list with <n> items, sum <total>
//     - a list that is not empty and not all numbers
//         -> list with <n> items, not all numbers
//     - an empty list
//         -> empty list
//     - an object with a text name AND a finite number age
//         -> person <name>, age <age>
//     - an object with a text name but no valid age
//         -> object with a name (<name>) but no valid age
//     - any other object
//         -> object without a valid name
//     - null
//         -> empty
//     - text
//         -> text of <n> characters
//
// Notes
// - A list is an object too, so check for lists BEFORE objects.
// - null also has typeof "object", so handle it explicitly.
//
// ------------------------------------------------------------
// PART 2: Print
// ------------------------------------------------------------
// 1. Print inspect(...) for every value, one per line.
// 2. Count the valid people (text name AND finite number age).
// 3. Print how many valid people were found.
// 4. Print the average age of the valid people.
//
// TODO: Define everything, then print:
// number list with 3 items, sum 6
// list with 2 items, not all numbers
// empty list
// person Ana, age 30
// object with a name (Ben) but no valid age
// object without a valid name
// empty
// text of 4 characters
// Valid people: 1
// Average age: 30

// ============================================================
// CHALLENGE 1: Sum a List
// ============================================================
// Goal: Use Array.isArray and check the items.
//
function sumList(input: unknown): string {
  let sum = 0;
  if (Array.isArray(input) && input != null) {
    const item: unknown[] = input;
    for (const n of item) {
      if (typeof n === "number" && Number.isFinite(n)) {
        sum = sum + n;
      } else {
        return "Not a number list";
      }
    }
    return "Sum:" + sum;
  }
  return "Not a number list";
}
//   - If input is a list of ONLY usable numbers (typeof number and
//     finite): returns "sum <total>"
//   - Otherwise: returns "not a number list"
//   - An empty list counts as a number list, with sum 0.
//
// Calls:
//   sumList([2, 3, 4])
//   sumList([2, "3"])
//   sumList("2,3")
//   sumList([])
//
// TODO: Define sumList, then print:
// sum 9
// not a number list
// not a number list
// sum 0

// ============================================================
// CHALLENGE 2: Is It a Real Object
// ============================================================
// Goal: Write the two-part object check.
//
function isObject(input: unknown): boolean {
  if (typeof input === "object" && input != null) {
    return true;
  }
  return false;
}
//   - Returns true for objects (lists count as objects).
//   - Returns false for null, text, numbers, and so on.
//
// Print the result for: {}, null, [1], "hi", 7
//
// TODO: Define isObject, then print:
// true
// false
// true
// false
// false

// ============================================================
// CHALLENGE 3: Read a Title (OPTIONAL STRETCH)
// ============================================================
// Goal: Read a property from unknown safely.
//
function titleOf(input: unknown): string {
  if (typeof input === "object" && input != null && "title" in input) {
    if (typeof input.title === "string") {
      return input.title;
    }
  }
  return "untitled";
}
//   - Returns the title property when the value is an object whose
//     title is text.
//   - Otherwise returns "untitled".
//
// Calls:
//   titleOf({ title: "Dune" })
//   titleOf({ title: 42 })
//   titleOf({})
//   titleOf(null)
//   titleOf(["Dune"])
//
// TODO: Define titleOf, then print:
// Dune
// untitled
// untitled
// untitled
// untitled

// ============================================================
// CHALLENGE 4: Validate Records (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine arrays, objects, loops and counts.
//
// A valid record is an object with:
//   - a text email that includes "@"
//   - a finite number age of 18 or more
//
// checkAll(input: unknown): void
//   - If input is not a list: prints "Input is not a list"
//   - Otherwise, for each record:
//       valid   -> prints "Valid: <email>"
//       invalid -> prints "Invalid record"
//   - At the end prints: <valid> valid, <invalid> invalid
//
// Calls:
//   checkAll([
//     { email: "a@x.com", age: 20 },
//     { email: "bad", age: 30 },
//     { email: "b@x.com", age: 17 },
//     null,
//     { email: "c@x.com", age: 41 },
//   ])
//   checkAll("nope")
//
// TODO: Define everything, then print:
// Valid: a@x.com
// Invalid record
// Invalid record
// Invalid record
// Valid: c@x.com
// 2 valid, 3 invalid
// Input is not a list
