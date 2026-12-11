// Day 47 Exercises: void, never, throw and try / catch
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day47-exercises.ts
// Type check: npx tsc --noEmit --strict day47-exercises.ts

// ============================================================
// MAIN PROJECT: Safe Half Processor
// ============================================================
// Goal: process a list of inputs, catching each failure so one bad
// input does not stop the rest.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere.
// - Inputs, in this order: [10, 7, NaN, 4]
//
// Functions to write:
function report(message: string): void {
  console.log("[report]", message);
}
//     - Prints: [report] <message>
function onfail(message: string): never {
  throw new Error(message);
}
//     - Always throws an Error with that message.
 function  half(n: number): number
 {
     if(!Number.isFinite(n))
     {
        onfail("not a usable number")
     }
     else if(!(n%2==0))
     {
        onfail(n +"is odd")
     }
     return n/2
 }
//     - Returns n divided by 2.
//     - Fails with "not a usable number" when n is not finite.
//     - Fails with "<n> is odd" when n is odd.
//     - Check "usable" before "odd".
//
// Steps:
function processing(list: number[]): void {
  let ok = 0;
  let bad = 0;

  report("Processing " + list.length + " inputs");

  for (const n of list) {
    try {
      const result = half(n);
      report(n + " -> " + result);
      ok++;
    } catch (error) {
      report(n + " failed: " + String(error));
      bad++;
    }
  }

  report("Done: " + ok + " ok, " + bad + " failed");
}
//   1. Report: Processing <count> inputs
//   2. For each input, try half(input):
//        - success: report "<input> -> <result>"
//        - failure: report "<input> failed: <error as text>"
//      (The error as text looks like: Error: 7 is odd)
//      Each failure is caught, and the loop continues.
//   3. Count successes and failures.
//   4. Report: Done: <ok> ok, <bad> failed
//
// TODO: Define everything, then print:
// [report] Processing 4 inputs
// [report] 10 -> 5
// [report] 7 failed: Error: 7 is odd
// [report] NaN failed: Error: not a usable number
// [report] 4 -> 2
// [report] Done: 2 ok, 2 failed

// ============================================================
// CHALLENGE 1: Greeter
// ============================================================
// Goal: Write a void function.
//
function greet(name: string): void {
  console.log("Hello, " + name + "!");
}
//   - Prints: Hello, <name>!
//
// Steps:
//   1. Call greet for "Ana" and "Ben".
//   2. Store the result of one call in a constant and print it.
//
// TODO: Define greet, then print:
// Hello, Ana!
// Hello, Ben!
// undefined

// ============================================================
// CHALLENGE 2: Throw and Catch
// ============================================================
// Goal: Use throw and try / catch.
//
function fail(message: string): never {
  throw new Error(message);
}
function percent(value: number): number {
  if (value < 0 || value > 100) {
    fail("Out of range");
  }
  return value;
}
//   - Throws new Error("out of range") when the value is below 0
//     or above 100.
//   - Otherwise returns the value.
//
// Steps:
//   1. For each of 50, 150, -5, call percent inside try / catch.
//   2. Success: print "ok <value>".
//   3. Failure: print "caught: <the error as text>".
//
// TODO: Define percent, then print:
// ok 50
// caught: Error: out of range
// caught: Error: out of range

// ============================================================
// CHALLENGE 3: A never Helper (OPTIONAL STRETCH)
// ============================================================
// Goal: Use never so a function needs no final return.
//
function fails(message: string): never {
  throw new Error(message);
}
function parseAge(text: string): number {
  if (!Number.isFinite(Number(text))) {
    fails("bad age:" + text);
  }
  return Number(text);
}
//   - Always throws an Error with that message.
// parseAge(text: string): number
//   - Converts the text with Number(text).
//   - Calls fail("bad age: <text>") when the result is not finite.
//   - Otherwise returns the number.
//
// Steps:
//   Call parseAge with "42" and "abc", each inside try / catch.
//   Print "age <n>" on success, or the error as text on failure.
//
// TODO: Define everything, then print:
// age 42
// Error: bad age: abc

// ============================================================
// CHALLENGE 4: Task Runner (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine void, never, try / catch, loops and counts.
//
// runTask(name: string): string
//   - "build", "test", "lint": returns "<name> done"
//   - anything else: calls a never function that throws
//     "unknown task: <name>"
// report(...): a void function that prints each result line.
//
// Steps:
//   1. Loop over ["build", "test", "deploy", "lint"].
//   2. Success: report "<name> done".
//   3. Failure: report "<name> failed (<error as text>)".
//   4. At the end report: <ok> passed, <bad> failed
//
// TODO: Define everything, then print:
// build done
// test done
// deploy failed (Error: unknown task: deploy)
// lint done
// 3 passed, 1 failed
