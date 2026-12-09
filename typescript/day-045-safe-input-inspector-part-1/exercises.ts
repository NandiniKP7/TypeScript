// Day 45 Exercises: Safe Input Inspector, part 1
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day45-exercises.ts
// Type check: npx tsc --noEmit --strict day45-exercises.ts

// ============================================================
// MAIN PROJECT: Safe Input Inspector, part 1
// ============================================================
// Goal: describe values of unknown type safely, then add up the
// usable numbers.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere. Use unknown for values you know nothing about.
// - Use this list:
//     const inputs: unknown[] = ["hello", 42, NaN, true, undefined, null, "", 3.5];
//
// ------------------------------------------------------------
// PART 1: Write inspect
// ------------------------------------------------------------
function inspect(value: unknown): string {
  if (typeof value === "string"&& value.length>0) {
    return value + ": is text with " + value.length + "characters";
  }
  else if (typeof value === "string" && value.length<=0) 
  {
    return "Empty text"
  }
  else if (typeof value ==="number"&& (Number.isFinite(value)))
  {
    return value +"is a Number"
  }
  else if(typeof value ==="number" && !(Number.isFinite(value)))
  {
    return  value +"is not a usable number"
  }
  else if(typeof value ==="boolean")
  {
    return value +"is a boolean "
  }
  else if(value ===undefined)
  {
    return "undefined is missing"
  }
  else
  {
    return "null is empty"
  }
}
//   Returns one line of text describing the value:
//     - non-empty text   -> "<text>" is text with <n> characters
//                           (the text is shown in quotes)
//     - empty text ""    -> empty text
//     - a usable number  -> <number> is a number
//     - NaN (or any number that is not usable)
//                        -> <number> is not a usable number
//     - true or false    -> <value> is a boolean
//     - undefined        -> undefined is missing
//     - null             -> null is empty
//
// ------------------------------------------------------------
// PART 2: Print
// ------------------------------------------------------------
// 1. Print inspect(...) for every item of inputs, one per line.
// 2. Add up only the usable numbers (typeof number AND finite).
// 3. Print the sum.
//
// TODO: Define everything, then print:
// "hello" is text with 5 characters
// 42 is a number
// NaN is not a usable number
// true is a boolean
// undefined is missing
// null is empty
// empty text
// 3.5 is a number
// Sum of usable numbers: 45.5

// ============================================================
// CHALLENGE 1: Text Length
// ============================================================
// Goal: Narrow with typeof.
//
function lengthOf(input: unknown): string {
  if (typeof input === "string") {
    return input + ": has" + input.length + "characters";
  } else {
    return "Not Text";
  }
}
//   - For text: returns "<text> has <n> characters"
//   - For anything else: returns "not text"
//
// Calls:
console.log(lengthOf("banana"));
console.log(lengthOf(99));
//
// TODO: Define lengthOf, then print:
// banana has 6 characters
// not text

// ============================================================
// CHALLENGE 2: Safe Add
// ============================================================
// Goal: Use typeof together with Number.isFinite.
//
function safeAdd(a: unknown, b: unknown): string {
  let sum;
  if (typeof a === "number" && typeof b === "number") {
    if (Number.isFinite(a) && Number.isFinite(b)) {
      sum = a + b;
      return sum.toString();
    } else {
      return "cannot add";
    }
  } else {
    return "cannot add";
  }
}
//   - If BOTH are usable numbers: returns their sum as text.
//   - Otherwise: returns "cannot add".
//
// Calls:
console.log(safeAdd(2, 3));
console.log(safeAdd(2, "3"));
console.log(safeAdd(NaN, 1));
console.log(safeAdd(Infinity, 1));
//
// TODO: Define safeAdd, then print:
// 5
// cannot add
// cannot add
// cannot add

// ============================================================
// CHALLENGE 3: Replace the any (OPTIONAL STRETCH)
// ============================================================
// Goal: Turn an unsafe any into a safe unknown.
//
// This function crashes for the number:
//
function loud(value: unknown): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else {
    return "NotText";
  }
}
console.log(loud("hi"));
console.log(loud(5));
//
// Change the parameter to unknown, and make loud(5) return
// "not text" instead of crashing.
//
// TODO: Rewrite it, then print:
// HI
// not text

// ============================================================
// CHALLENGE 4: Clean the Readings (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine unknown, loops, totals and continue.
//
// Use this list (type unknown[]):
let list: unknown[] = [10, "20", NaN, true, 30, null, 5.5, undefined, "x"];
//
let numbers: number[] = [];
let texts = [];
let skipped = [];
for (let i = 0; i < list.length; i++) {
  if (typeof list[i] === "number" && Number.isFinite(list[i])) {
    numbers.push(list[i]);
  } else if (typeof list[i] === "string") {
    texts.push(list[i]);
  } else {
    skipped.push(list[i]);
  }
}
let sum = numbers.reduce((acc, r) => acc + r, 0);
console.log(sum);
console.log(texts);
console.log(skipped.length);
// Loop through it and keep three results:
//   - a running total of the usable numbers
//   - a list of the text values (strings)
//   - a count of everything skipped (not text, and not a usable number)
//
// Print the three results.
//
// TODO: Define everything, then print:
// Total: 45.5
// Texts: 20, x
// Skipped: 4
