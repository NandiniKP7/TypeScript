// Day 55 Exercises: External User Validator, part 3
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day55-exercises.ts
// Type check: npx tsc --noEmit --strict day55-exercises.ts

// ============================================================
// MAIN PROJECT: External User Validator, part 3
// ============================================================
// Goal: parse eight JSON texts, check each one, report the
// reason when it is rejected, then print the summary.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere. Parsed data is unknown.
// - A valid User has:
//     - a name that is non-empty text
//     - a role that is exactly "admin" or "member"
//     - an address that is an object with a non-empty city
//     - an optional phone: may be missing, but must be text if present
// - A text that is not valid JSON must not crash the program.
//
// Data (copy it as real code below):
//
function namecheck(value: unknown): value is string {
  return typeof value === "string" && value.trim() != "";
}
type Role = "admin" | "member";
function roleCheck(value:unknown):value is Role
{
    return typeof value=="string" && value!=null && value=="admin" || value=="member"
}
type Address={"city":string}
function addresscheck(value: unknown): value is { city: string } {
  return (
    typeof value == "object" &&
    value != null &&
    "city" in value &&
    typeof value.city === "string" &&
    value.city.trim() != ""
  );
}
type contact = { phone?: string };
function phone(value: unknown): value is contact {
  if (typeof value !== "object" || value == null) return false;
  if (!("phone" in value)) return true;
  return typeof value.phone === "string";
}

type user={name:string ,role:Role , address:Address, phone?:string}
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

//
// Steps
// 1. Turn each text into a value without crashing on bad text.
// 2. Check the value against the rules above.
// 3. Print one line per text, numbers start at 1:
//      valid:    #<number> valid: <name> (<role>) from <city>, phone <phone or none>
//      rejected: #<number> rejected: <reason>
// 4. After the lines, print:
//      Valid: <count> Rejected: <count>
//      Cities: <cities of the valid users, joined with ", ">
//      Admins: <how many valid users are admins>
//
// Reasons (use exactly these texts):
//   not valid JSON
//   not an object
//   name must be non-empty text
//   role must be admin or member
//   address must have a city
//   phone must be text
//
// Note: each rejected text shows ONE reason, the first rule it breaks.
// Check in this order: object, name, role, address, phone.
//
// Expected output:
// #1 valid: Ana (admin) from Oslo, phone 555-0101
// #2 valid: Ben (member) from Rome, phone none
// #3 rejected: role must be admin or member
// #4 rejected: not valid JSON
// #5 rejected: address must have a city
// #6 rejected: name must be non-empty text
// #7 rejected: phone must be text
// #8 rejected: not an object
// Valid: 2 Rejected: 6
// Cities: Oslo, Rome
// Admins: 1

// TODO: your code here

// ============================================================
// CHALLENGE 1: Nested Shape
// ============================================================
// Goal: write a guard that calls another guard.
//
// Rules
// - Types: Point has x and y (numbers). Shape has a label (text)
//   and a center (a Point).
// - Write isPoint: both numbers must be finite.
type points = { x: number; y: number };
function isObject(value: unknown): value is object {
  return typeof value == "object" && value != null;
}
function isPoint(value: unknown): value is points {
  return (
    isObject(value) &&
    "x" in value &&
    typeof value.x == "number" &&
    Number.isFinite(value.x) &&
    "y" in value &&
    typeof value.y === "number" &&
    Number.isFinite(value.y)
  );
}
type Shape = { label: string; center: points };

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() != "";
}

function shapeSorter(value: unknown): value is Shape {
  return (
    isObject(value) &&
    "label" in value &&
    isNonEmptyString(value.label) &&
    "center" in value &&
    isPoint(value.center)
  );
}
// - Write isShape: a non-empty label and a valid center.
const Data: unknown[] = [
  { label: "A", center: { x: 1, y: 2 } },
  { label: "B", center: { x: 1 } },
  { label: "C" },
  { label: "D", center: { x: 0, y: 0 } },
];
// - For each value print ok or bad.
//
for (const p of Data) {
  if (shapeSorter(p)) {
    console.log("ok");
  } else {
    console.log("bad");
  }
}
// Expected output:
// ok
// bad
// bad
// ok

// TODO: your code here

// ============================================================
// CHALLENGE 2: List of Names
// ============================================================
// Goal: write a list guard.
//
// Rules
// - Write isNameList(value: unknown): value is string[]
function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim() != "";
}
function isNameList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}
// - True for a list where every item is a non-empty text.
// - Print the result for ["a", "b"], ["a", ""], "a" and [].
//
// Expected output:
// true
// false
// false
// true

// TODO: your code here

// ============================================================
// CHALLENGE 3 (OPTIONAL STRETCH): Optional Note
// ============================================================
// Goal: check an optional property.
//
// Rules
// - Type: Note has a title (text) and an optional note (text).
// - Write isNote: the title must be non-empty text; note may be
//   missing, but must be text when present.
// - Print valid or invalid for:
//     { title: "Buy milk" }
//     { title: "Call Ana", note: "after 5" }
//     { title: "Pay rent", note: 5 }
//
// Expected output:
// valid
// valid
// invalid

// TODO: your code here

// ============================================================
// CHALLENGE 4 (OPTIONAL STRETCH): Safe Age
// ============================================================
// Goal: combine JSON.parse, try / catch and a check.
//
// Rules
// - Write readAge(text: string): number | null
// - It parses the text and returns the number only when it is a
//   whole number from 0 to 120.
// - In every other case (not JSON, wrong type, out of range)
//   it returns null.
// - Print the result for "31", "abc", "-4", '"31"' (the text of a
//   JSON string) and "150".
//
// Expected output:
// 31
// null
// null
// null
// null

// TODO: your code here
