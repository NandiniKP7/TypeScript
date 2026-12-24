// day59.ts
// Run: npx tsx day59.ts      Check: npx tsc --noEmit --strict day59.ts
// (If tsc complains about names declared twice, add: export {} on line 1)

// ---- Data (copy exactly) ----
const incoming: unknown[] = [
  { id: 1, member: "Ana", plan: "basic", classes: [101, 102, 103] },
  {
    id: 2,
    member: "Ben",
    plan: "plus",
    classes: [101, 102, 103, 104, 105],
    coupon: "NEW5",
  },
  { id: 3, member: "Cara", plan: "pro", classes: [] },
  { id: 4, member: "", plan: "basic", classes: [101] },
  { id: 5, member: "Eve", plan: "gold", classes: [101] },
  { id: "6", member: "Finn", plan: "basic", classes: [101] },
  { id: 7, member: "Gus", plan: "pro", classes: [101, 0, 102] },
  "booking 8",
  { id: 9, member: "Hana", plan: "basic", classes: [101, 102], coupon: 5 },
  {
    id: 10,
    member: "Ivan",
    plan: "pro",
    classes: [201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212],
  },
  null,
  { id: 12, member: "", plan: "diamond", classes: "none" },
  {
    id: 13,
    member: "Jo",
    plan: "basic",
    classes: [301, 302, 303, 304],
    coupon: "BOGUS",
  },
];

type Plan = "basic" | "plus" | "pro";
type booking = {
  id: number;
  member: string;
  plan: Plan;
  classes: number[];
  coupon?: string;
};
//--------checks--------
function isPoistiveNumber(value: unknown): boolean {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}
function isnonEmptyText(value: unknown): boolean {
  return typeof value === "string" && value.trim() != "";
}
function notEmptyArray(value: unknown): boolean {
  return Array.isArray(value) && value.every(isPoistiveNumber);
}
function isPlan(value: unknown): boolean {
  return (
    (typeof value === "string" && value === "basic") ||
    value === "plus" ||
    value === "pro"
  );
}
function objectCheck(value: unknown): value is Record<string, unknown>  {
 return (typeof value === "object" && value != null)
}  
//-------- reasons------------
function Reasons(value: unknown): string[] {
  if(!objectCheck(value))
  {
    return ["not an object"]
  }
  let reasons: string[] = [];
  if (!isPoistiveNumber(value)) {
    reasons.push("id must be a positive whole number");
  }
  if (!isnonEmptyText(value)) {
    reasons.push("member must be non-empty text");
  }
  if (!isPlan(value)) {
    reasons.push("plan must be basic, plus or pro");
  }
  if (!notEmptyArray(value)) {
    reasons.push("classes must be a list of positive whole numbers");
  }
  if ("coupon" in value && typeof value.coupon !== "string") {
    reasons.push("oupon must be text");
  }
  return reasons;
}
type Accepted={
  status: "accepted";
  position: number;
  booking: booking;
}

type Rejected = {
  status: "rejected";
  position: number;
  reasons: string[];
};

type checked =Accepted|Rejected

function isPlanPrice(value:Plan):number
{
  if(value=="basic")
  {
    return 20
  }
   else if(value=="plus")
  {
    return 35
  }
   else if(value=="pro")
  {
    return 50
  }
  else
  {
    return AssertNever(value)
  }
}
function AssertNever(value:never):never{
  throw new Error("unhandled:"+JSON.stringify(value))
}
function includedClasses(value:Plan):number
{
  if(value=="basic")
  {
    return 2
  }
   else if(value=="plus")
  {
    return 4
  }
   else if(value=="pro")
  {
    return 10
  }
  else
  {
    return AssertNever(value)
  }
}

function extraClasses(value:booking):number
{
  let classes =value.classes.length
  if(classes <=includedClasses(value.plan))
  {
    return isPlanPrice(value.plan)
  }
  else
  {
    return isPlanPrice(value.plan)+6
  }
}
// ---- Mission ----
// A gym receives booking records from another system. Each one is untrusted.
// Check every record, print an accepted line (with price) or a rejected line
// (with reasons), then print a summary.

// ---- Plan before you code (5 min). Answer here in comments: ----
// 1. What are the types, and what does each result variant carry?
// 2. Which small guards do you need, and which values does each reject?
// 3. What does the checker return, and how does the result use it?
// 4. Which functions need assertNever?
// 5. Which day's tool do you need for each step?

// ---- Rules ----
// 1. A valid booking has:
//      id      positive whole number
//      member  non-empty text
//      plan    "basic", "plus" or "pro"
//      classes a list of positive whole numbers (may be empty)
//      coupon  optional; when present it must be text
// 2. A value that is not an object has the single reason: not an object
// 3. For an object, collect ALL problems, in the order of rule 1. Exact texts:
//      id must be a positive whole number
//      member must be non-empty text
//      plan must be basic, plus or pro
//      classes must be a list of positive whole numbers
//      coupon must be text
//    Several reasons are joined with "; "
// 4. Each value gives one of two results, told apart by status:
//      "accepted" (position starting at 1, and the booking)
//      "rejected" (position and the list of reasons)
// 5. Price of an accepted booking:
//      plan price: basic 20, plus 35, pro 50
//      + 6 for every EXTRA class
//      - 5 when coupon is exactly "NEW5" (any other coupon does nothing)
//    Included classes: basic 2, plus 4, pro 10.
//    Extra classes = classes above the included ones, never below 0.
//    The 6 is a DEFAULT PARAMETER of the total function.
// 6. Plan price and included classes are each found by a function that
//    handles every plan and ends in assertNever.
//    The line printer handles both result variants and ends in assertNever.
// 7. Revenue = sum of the totals of accepted bookings, added by a function
//    with a REST PARAMETER.
// 8. Best booking = accepted one with the highest total. A tie: the first wins.
// 9. After a line ---, print the summary lines exactly as in the expected output.
// 10. One report line per value, in order.
//     Accepted: #<position> <member> (<plan>): <number of classes> classes, <extra classes> extra, total <total>
//     Rejected: #<position> rejected: <reasons joined with "; ">

// ---- Test each piece alone with these ----
// Checker (empty list = valid):
//   { id: 1, member: "Ana", plan: "basic", classes: [101, 102, 103] }  -> []
//   { id: 5, member: "Eve", plan: "gold", classes: [101] }             -> ["plan must be basic, plus or pro"]
//   { id: 9, member: "Hana", plan: "basic", classes: [101, 102], coupon: 5 } -> ["coupon must be text"]
//   { id: 12, member: "", plan: "diamond", classes: "none" }           -> three reasons
//   "booking 8"                                                         -> ["not an object"]
//   null                                                                -> ["not an object"]
// Plan price / included classes: basic 20 / 2, plus 35 / 4, pro 50 / 10
// Total:
//   basic, 3 classes, no coupon        -> 26
//   plus, 5 classes, coupon "NEW5"     -> 36
//   pro, 0 classes                     -> 50
//   pro, 12 classes                    -> 62
//   basic, 4 classes, coupon "BOGUS"   -> 32
// Revenue: 26, 36, 50, 62, 32 -> 206      (no numbers) -> 0
// Result: first record, position 1 -> { status: "accepted", position: 1, booking: ... }
//         "booking 8", position 8  -> { status: "rejected", position: 8, reasons: ["not an object"] }

// ---- Types: write yourself from the rules ----
// Plan, Booking, the two result variants, and the union Checked.
// Every function needs typed parameters and a return type.

// ---- Expected output ----
// #1 Ana (basic): 3 classes, 1 extra, total 26
// #2 Ben (plus): 5 classes, 1 extra, total 36
// #3 Cara (pro): 0 classes, 0 extra, total 50
// #4 rejected: member must be non-empty text
// #5 rejected: plan must be basic, plus or pro
// #6 rejected: id must be a positive whole number
// #7 rejected: classes must be a list of positive whole numbers
// #8 rejected: not an object
// #9 rejected: coupon must be text
// #10 Ivan (pro): 12 classes, 2 extra, total 62
// #11 rejected: not an object
// #12 rejected: member must be non-empty text; plan must be basic, plus or pro; classes must be a list of positive whole numbers
// #13 Jo (basic): 4 classes, 2 extra, total 32
// ---
// Accepted: 5 of 13
// Revenue: 206
// Best booking: #10 Ivan (62)
// Plans: basic 2, plus 1, pro 2
// Rejected: 4, 5, 6, 7, 8, 9, 11, 12

// ---- Check yourself ----
// [ ] Output matches exactly and tsc shows no errors.
// [ ] Booking 3 -> classes [1, 2, 3] (still pro): line becomes
//     "#3 Cara (pro): 3 classes, 0 extra, total 50"; nothing else changes.
// [ ] Booking 13 -> coupon "NEW5": its total becomes 27, Revenue becomes 201.

// ---- OPTIONAL STRETCH 1: Extra Class Total ----
// Print the total number of extra classes over all accepted bookings.
// Expected: Extra classes: 6

// ---- OPTIONAL STRETCH 2: Several Reasons ----
// Print how many rejected values have more than one reason.
// Expected: Multiple reasons: 1

// ---- OPTIONAL STRETCH 3: A New Plan ----
// Add plan "student" (price 10, includes 1 class). First read the compiler
// errors and notice which functions they point to. Then make it accepted.
// Add at the end of the data: { id: 14, member: "Kim", plan: "student", classes: [1, 2] }
// Expected new line: #14 Kim (student): 2 classes, 1 extra, total 16
// The reason text for a wrong plan stays: plan must be basic, plus or pro
// Summary becomes: Accepted: 6 of 14 and Plans: basic 2, plus 1, pro 2, student 1

// ---- Reflection (write in a comment) ----
// 1. How many hints did you use today?
// 2. Which function was hardest to get right?
// 3. Which day's topic do you want to revisit?
