// Day 49 Exercises: Union Types
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day49-exercises.ts
// Type check: npx tsc --noEmit --strict day49-exercises.ts

// ============================================================
// MAIN PROJECT: Order Identifier Normalizer
// ============================================================
// Goal: turn mixed order ids (numbers and text) into one form,
// count the kinds, and describe contacts using an object union.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere.
// - Order , in this order, as a list of string-or-number items:
let ids: (string | number)[] = [1042, "ord-77", " 88 ", "ORD-5", 12];
//
function normalize(id: string | number): string {
  if (typeof id === "number") {
    return "ORD-" + id;
  } else if (typeof id === "string") {
    let trimmed = id.trim();
    if (trimmed.startsWith("ord") || trimmed.startsWith("ORD")) {
      return trimmed.toUpperCase();
    } else {
      return "ORD-" + trimmed;
    }
  }
  return "0";
}

// Part 1: normalize each id into the form ORD-<id>
//   - Number: ORD- followed by the number.
//   - Text: trim it, put it in capital letters, then add ORD-
//     only if it is not already at the start.
//   - Print one normalized id per line.
//
// Part 2: count how many ids are numbers and how many are text.
//   - Print: Numbers: <n>, text: <n>
let nums = 0;
let strings = 0;
for (const item of ids) {
  if (typeof item === "number") {
    nums = nums + 1;
  } else if (typeof item === "string") {
    strings = strings + 1;
  }
}
console.log(nums);
console.log(strings);
//
// Part 3: contacts, using a union of two object types:
type contacts = {
  channel: string;
  address?: string;
  phone?: string;
};
let cont: contacts[] = [
  { channel: "email", address: "ana@x.com" },
  { channel: "sms", phone: "555-0101" },
];

function channel(con: contacts): string {
  if (con.address != null && con.phone == null) {
    return con.channel + ":" + con.address;
  } else {
    return con.channel + ":" + con.phone;
  }
}
//---------------------- forced example---------
type EmailContact = { channel: string; address: string };
type PhoneContact = { channel: string; phone: string };

const contacts: (EmailContact | PhoneContact)[] = [
  { channel: "email", address: "ana@x.com" },
  { channel: "sms", phone: "555-0101" },
];

function describe(c: EmailContact | PhoneContact): string {
  if ("address" in c) {
    return c.channel + ": " + c.address;
  }
  return c.channel + ": " + c.phone;
}

for (const c of contacts) {
  console.log(describe(c));
}
//   - Both have a channel. One has an address, the other a phone.
//   - Print: <channel>: <address or phone>
//

// TODO: Define everything, then print:
// ORD-1042
// ORD-77
// ORD-88
// ORD-5
// ORD-12
// Numbers: 2, text: 3
// email: ana@x.com
// sms: 555-0101

// ============================================================
// CHALLENGE 1: Size of a Value
// ============================================================
// Goal: Take a string | number parameter.
//
function sizeOf(value: string | number): string {
  if (typeof value === "string") {
    return "Text of " + value.length + "characters";
  } else if (typeof value === "number") {
    return "number squared is:" + value * value;
  }
  return "0";
}
//   - Text   -> "text of <n> characters"
//   - Number -> "number squared is <n * n>"
//
// Print the result for: "apple", 7
//
// TODO: Define sizeOf, then print:
// text of 5 characters
// number squared is 49

// ============================================================
// CHALLENGE 2: Mixed Total
// ============================================================
// Goal: Loop over an array of unions.
//

const items: (string | number)[] = [10, "abc", 5, "hello", 2];

function lenGen(list: (string | number)[]): number {
  let numTotal = 0;

  for (const item of list) {
    if (typeof item == "number") {
      numTotal = numTotal + item;
    } else {
      numTotal = numTotal + item.length;
    }
  }
  return numTotal;
}
//
// Add numbers as they are, and add the LENGTH of text items.
// Print the total.
//
// TODO: Define everything, then print:
// 25

// ============================================================
// CHALLENGE 3: Number or Text (OPTIONAL STRETCH)
// ============================================================
// Goal: Return a union.
//
function smartParse(text: string): string | number {
  let trimmed = text.trim();
  let num = Number(trimmed);
  if (Number.isFinite(num) && trimmed != "") {
    return num;
  }

  return text;
}
//   - Trim the text.
//   - If Number(trimmed) is finite AND the trimmed text is not empty,
//     return the number.
//   - Otherwise return the trimmed text.
//
// Calls: "42", " 3.5 ", "hello", ""
// For each, print: "<value>" is <typeof value>   (value in quotes)
//
// TODO: Define smartParse, then print:
// "42" is number
// "3.5" is number
// "hello" is string
// "" is string

// ============================================================
// CHALLENGE 4: Media Library (OPTIONAL STRETCH)
// ============================================================
// Goal: Use an object union, in, typeof, a loop and a total.
//
// type Book  = { title: string; pages: number }
// type Video = { title: string; minutes: number }
//
// List of Book-or-Video items:
//   Dune  (412 pages)
//   Alien (117 minutes)
//   Emma  (320 pages)
//   Heat  (170 minutes)
//
// For each item print: <title>: <n> pages   or   <title>: <n> minutes
// Then print the total pages and the total minutes.
//
// TODO: Define everything, then print:
// Dune: 412 pages
// Alien: 117 minutes
// Emma: 320 pages
// Heat: 170 minutes
// Pages: 732
// Minutes: 287
