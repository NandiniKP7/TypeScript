// Day 50 Exercises: Type Narrowing with typeof and Control Flow
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day50-exercises.ts
// Type check: npx tsc --noEmit --strict day50-exercises.ts

// ============================================================
// MAIN PROJECT: Payment Amount Cleaner
// ============================================================
// Goal: turn mixed inputs into usable amounts, or "invalid", then
// total the valid ones.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere.
// - Inputs, in this order, as a list of string-or-number items:
//
//
// A usable amount is a number that is finite AND above 0.
//   - A number input is usable as it is, if it passes the rule above.
//   - A text input may have spaces around it and a leading $.
//     Clean it, convert it to a number, then apply the same rule.
//   - Anything else (including empty text, 0 and negatives) is invalid.
//
function check(value: number | string): number | string {
  if (typeof value === "number" && value>0 && Number.isFinite(value)) {
    return value;
  } else if (typeof value === "string") {
    let result=value.trim() 
    if (Number.isFinite(Number(result))&& Number(result)>0) {
      return Number(result);
    }
    else if(result.startsWith("$"))
    {
       let final= result.replace("$","")
       if (Number.isFinite(Number(final))&& Number(final)>0) {
      return Number(final);
    }
    }
  }
  return "invalid";
}
let inputs: (number | string)[] = [25, "30.50", "$12", " 7 ", "abc", -5, "", 0];
let validTotal: number = 0;
let invalidTotal = 0;
for (const input of inputs) {
  let result = check(input);
  if (result == "invalid") {
    invalidTotal++;
  } else if (typeof result === "number" && result >0) {
    validTotal = validTotal + result;
  }
}
// Steps:
//   1. For each input, print: [<original input>] -> <amount or invalid>
//      (the original text is shown as it was, spaces included)
//   2. Add up the valid amounts.
//   3. Count the invalid inputs.
//   4. Print the total, then the invalid count.
//
// TODO: Define everything, then print:
// [25] -> 25
// [30.50] -> 30.5
// [$12] -> 12
// [ 7 ] -> 7
// [abc] -> invalid
// [-5] -> invalid
// [] -> invalid
// [0] -> invalid
// Valid total: 74.5
// Invalid: 4

// ============================================================
// CHALLENGE 1: Three Kinds
// ============================================================
// Goal: Narrow a three-member union.
//
function describe(value: string | number | boolean): string {
  if (typeof value === "number") {
    return "number doubled is :" + value * 2;
  } else if (typeof value === "string") {
    return "text of :" + value;
  }
  return value ? "flag is on" : "flag is off";
}
//   - Text    -> "text of <n>"
//   - Number  -> "number doubled is <n * 2>"
//   - Boolean -> "flag is on" (true) or "flag is off" (false)
//
// Print the result for: "hello", 21, true, false
//
// TODO: Define describe, then print:
// text of 5
// number doubled is 42
// flag is on
// flag is off

// ============================================================
// CHALLENGE 2: Label Maker
// ============================================================
// Goal: Use early returns with undefined.
//
function makeLabel(value: string | number | undefined): string {
  if (value === undefined) {
    return "none";
  } else if (typeof value === "number") {
    return "#" + value;
  } else if (typeof value === "string") {
    return value.trim().toUpperCase();
  }
  return "none";
}
//   - undefined -> "none"
//   - Number    -> "#<n>"   (0 is a real number: it gives "#0")
//   - Text      -> the trimmed text in capital letters
//
// Print the result for: undefined, 7, "  ab ", 0
//
// TODO: Define makeLabel, then print:
// none
// #7
// AB
// #0

// ============================================================
// CHALLENGE 3: Value or Function (OPTIONAL STRETCH)
// ============================================================
// Goal: Narrow with typeof x === "function".
//
function read(source: (() => number) | number): number {
  return typeof source === "function" ? source() : source;
}
//   - If the source is a function: call it and return the result.
//   - Otherwise: return the number as it is.
//
// Print:
//   read(5)
//   read(() => 2 + 3)
//   the sum of read(10) and read(() => 20)
//
// TODO: Define read, then print:
// 5
// 5
// 30

// ============================================================
// CHALLENGE 4: Price Tags (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine narrowing, a loop, a counter and a total.
//
// Tags (type (string | number | undefined)[]):
//   ["$5", 10, undefined, "x", " 2.5 ", 0]
//
// priceOf(tag: string | number | undefined): number | null
//   - undefined -> null
//   - Number    -> itself if positive and finite, otherwise null
//   - Text      -> trim it, remove a leading $, convert to a number;
//                  that number if positive and finite, otherwise null
//
// Steps:
//   1. Loop through the tags WITH their index.
//   2. Print "<index>: <price>" or "<index>: skipped".
//   3. Print the total of the prices, then the count of skipped tags.
//
// TODO: Define everything, then print:
// 0: 5
// 1: 10
// 2: skipped
// 3: skipped
// 4: 2.5
// 5: skipped
// Total: 17.5
// Skipped: 3
