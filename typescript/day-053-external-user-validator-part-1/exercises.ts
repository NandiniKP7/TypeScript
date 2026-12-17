// Day 53 Exercises: Type Predicates (Reusable Guards)
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day53-exercises.ts
// Type check: npx tsc --noEmit --strict day53-exercises.ts


// ============================================================
// MAIN PROJECT: Value Sorter
// ============================================================
// Goal: sort a list of unknown values into typed lists using
// reusable guards.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere.
// - Use this list (type unknown[]), in this order:
//     ["Ana", 31, "a@x.com", true, "", NaN, null, 200]
//
// Steps
//   1. Write three guards. Each takes an unknown value and tells
//      TypeScript what type it is when the answer is true:
//        - isNonEmptyString: true for text that is not empty
//        - isFiniteNumber:   true for a number that is finite (so NaN
//                            and Infinity are false)
//        - isBoolean:        true for true or false
function isNonEmptyString(value:unknown):value is string
{
    return typeof value ==="string" && value.trim()!=""
}
function isFiniteNumber(value:unknown):value is number
{
    return typeof value==="number" && Number.isFinite(value)
}
function isBoolean(value:unknown):value is boolean
{
    return typeof value==="boolean"
}
//   2. Make three typed lists from the original list, one per guard:
//        - texts   (a list of strings)
//        - numbers (a list of numbers)
//        - flags   (a list of booleans)
//      Keep the original order inside each list.
const list:unknown[]= ["Ana", 31, "a@x.com", true, "", NaN, null, 200]
const stringList=list.filter(isNonEmptyString)
console.log("Texts: ",stringList)
const numberList=list.filter(isFiniteNumber)
console.log("Numbers:",numberList)
const flagsList=list.filter(isBoolean)
console.log("flags:",flagsList)
console.log("Rejected:",list.length-(stringList.length+numberList.length+flagsList.length))
let sum =numberList.reduce((s,r)=>s+r,0)
console.log(sum)
let uppercaselist =stringList.map((r=>r.toUpperCase()))
console.log(uppercaselist)
//   3. Count the rejected values: the ones that fit none of the guards.
//   4. Make a list of the texts in capital letters.
//   5. Add up the numbers.
//   6. Print the six result lines.
//
// Spec note (plain words)
//   - Lists are printed joined with ", ".
//
// TODO: Define everything, then print:
// Texts: Ana, a@x.com
// Numbers: 31, 200
// Flags: true
// Rejected: 3
// Upper texts: ANA, A@X.COM
// Number sum: 231



// ============================================================
// CHALLENGE 1: Your First Guard
// ============================================================
// Goal: Write a type predicate.
//
function isPositive(value:unknown):value is number
{
    return  typeof value==="number" && value >0
}
function describe(value:unknown):string
{
    if(isPositive(value))
    {
        return "postive" +value
    }
    return "not poistive"
}
// Steps
//   1. Write isPositive(value: unknown). Its return type tells
//      TypeScript that a true answer means the value is a number.
//   2. It is true only for finite numbers above 0.
//   3. Write describe(input: unknown): string. It uses isPositive:
//        - positive  -> "positive <n>"
//        - otherwise -> "not positive"
//   4. Print the result of describe for: 5, -3, "7", 0
//
// TODO: Define everything, then print:
// positive 5
// not positive
// not positive
// not positive



// ============================================================
// CHALLENGE 2: Clean the List
// ============================================================
// Goal: Use a guard with filter.
//
const raw: unknown[] = [" ", "tea", 3, "milk", "", null, "eggs"]
//
function stringHandle(value:unknown):value is string
{
    return typeof value ==="string" && value.trim()!=""
}
 let string=''
 let counter=0
for (const r of raw)
{ 
    if(stringHandle(r))
    {
        counter++
        string=string+ "+" +r
    }
}
console.log(counter)
console.log(string)

const clean = raw.filter(stringHandle);
console.log(clean.length);
console.log(clean.join("+"));
// Steps
//   1. Write a guard for "text that is not empty".
//   2. Use it with filter to make a list of strings.
//   3. Print how many items it has.
//   4. Print the list joined with "+".
//
// Spec note (plain words)
//   - Here a text of only spaces counts as empty too, so " " is
//     rejected. The expected output needs that.
//
// TODO: Define everything, then print:
// 3
// tea+milk+eggs



// ============================================================
// CHALLENGE 3: Spot the Lying Guard (OPTIONAL STRETCH)
// ============================================================
// Goal: See why a guard must tell the truth.
//
// This guard is wrong. Copy it and run the code. Read the output.
//
//   function isNumber(value: unknown): value is number {
//     return typeof value === "string";
//   }
//   const items: unknown[] = [4, "x", 6];
//   let total = 0;
//   for (const item of items) {
//     if (isNumber(item)) {
//       total += item;
//     }
//   }
//   console.log(total);
//
// Steps
//   1. Run it. It prints 0x, which is wrong.
//   2. Find why the guard does not match its promise.
//   3. Fix the guard so the output is right.
//
// TODO: After the fix, print:
// 10



// ============================================================
// CHALLENGE 4: Survey Answers (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine guards, filter, map, loops and totals.
//
// Answers (type unknown[]):
//   ["yes", 4, "no", 5, "yes", true, 3, "maybe", NaN, "", 5]
//
// Steps
//   1. Write isYesNo: true only for the words "yes" and "no".
//   2. Write isRating: true for a whole number from 1 to 5.
//   3. Count the "yes" answers and the "no" answers.
//   4. Make the list of ratings, in the original order.
//   5. Work out the average rating, shown with one decimal.
//   6. Count the ignored answers: the ones that are neither a
//      yes/no word nor a rating.
//
// TODO: Define everything, then print:
// Yes: 2
// No: 1
// Ratings: 4, 5, 3, 5
// Average rating: 4.3
// Ignored: 4