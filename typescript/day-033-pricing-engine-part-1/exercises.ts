// Day 33 Exercises: Pricing Engine, part 1
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day33-exercises.ts


// ============================================================
// MAIN PROJECT: Pricing Engine, part 1
// ============================================================
// A shop has a list of prices [100, 250, 40].
// Write three pricing rules as separate functions:
//   studentDiscount: 10% off (price times 0.9)
//   addTax: 20% tax (price times 1.2)
//   couponFifty: takes 50 off, but never goes below 0
// Then write applyRule(prices, rule) that takes the list and a rule
// as a callback, and returns a NEW list with the rule applied to
// every price.
// The last line applies two rules in a row: first the student
// discount, then the coupon.
//
// TODO: Define the rules and applyRule, then print:
// Original: 100, 250, 40
// Student discount: 90, 225, 36
// Tax 20%: 120, 300, 48
// Coupon 50 off: 50, 200, 0
// Student then coupon: 40, 175, 0

function studentDiscount(n:number):number
{
  return n-n*10/100
}
function addTax(n:number):number{
    return n+n*20/100
}
function halfDiscount(n:number):number
{
    let result=n-50
    if(result>0)
    {
        return result
    }
     else{
        return 0
     }
}
function applyRule(val:number[] , op:(n:number)=>number):number[]
{
    let result:number[]=[]
   for(const v of val)
   {
    result.push(op(v))
   }
   return result
}
const totalPrices=[100, 250, 40]
console.log("StudentDiscount:",applyRule(totalPrices,studentDiscount))
// ============================================================
// CHALLENGE 1: Apply Twice
// ============================================================
// Goal: Receive a callback and call it more than once.
// Write applyTwice(value, change) where change is a callback from
// number to number.
// Use it with double (n times 2) and addThree.
//
// TODO: Define double, addThree and applyTwice, then print
// applyTwice(5, double), applyTwice(5, addThree), applyTwice(1, double)
//
// Expected:
// 20
// 11
// 4

function double(n:number):number
{
 return n*2
}
function addThree(n:number):number
{
    return n+3
}
function applyTwice(value:number ,op:(n:number)=>number):number
{
    return op(op(value))
}
console.log(applyTwice(5, double))
console.log(applyTwice(5, addThree))
console.log(applyTwice(1, double))

// ============================================================
// CHALLENGE 2: Transform All
// ============================================================
// Goal: Call a callback inside a loop.
// Write transformAll(numbers, change) that returns a new array with
// change applied to each number (do not use map).
// Try it with square and negate on [1, 2, 3, 4], and print the
// original array afterwards to show it did not change.
// Use .join(", ") to print arrays.
//
// TODO: Define square, negate and transformAll, then print:
// 1, 4, 9, 16
// -1, -2, -3, -4
// 1, 2, 3, 4

function square(n:number):number
{
    return n*n
}
function negate(n:number):number
{
    return -n
}

function transformAll(val:number[],op:(n:number)=>number):number[]
{
    const result:number[] =[]
    for(const i of val)
    {
         result.push(op(i))
    }
    return result 
}
const nums: number[] = [1, 2, 3, 4];
console.log(transformAll(nums, square).join(", "));
console.log(transformAll(nums,negate).join(', '))
console.log(nums.join(', '))

// ============================================================
// CHALLENGE 3: Count Matching (OPTIONAL STRETCH)
// ============================================================
// Goal: A callback that returns boolean.
// Write countMatching(numbers, test) where test takes a number and
// returns a boolean. It returns how many numbers pass the test.
// Write isEven and isBig (above 12).
// Use the data [4, 15, 8, 23, 12, 7].
//
// TODO: Define the functions, then print:
// Even: 3
// Big: 2

function isEven(n:number):boolean
{
    if(n%2==0)
    {
        return true
    }
    else
    {
        return false
    }
}

function isBig(n:number):boolean
{
    if(n>12)
    {
        return true
    }
    else
    {
        return false
    }
}
function Calculation(data:number[] ,op:(n:number)=>boolean)
{
    let count =0
    for (let i=0; i<data.length;i++)
    {
        if(op(data[i]))
        {
            count++
        }
    }
    return count
}
const data:number[]= [4, 15, 8, 23, 12, 7]
console.log(Calculation(data,isEven))
console.log(Calculation(data,isBig))
// ============================================================
// CHALLENGE 4: Receipt Lines (OPTIONAL STRETCH)
// ============================================================
// Goal: A callback with two parameters, plus arrays and string building.
//
// buildLines(prices, makeLine): loops with an index and calls
//   makeLine(price, position), where position starts at 1.
//   Returns an array of strings.
// simpleLine: returns text like "1. $100".
// taxLine: returns text like "Item 1: 120 with tax"
//   (the price with 20% tax).
// printLines(lines): prints each string on its own line.
// Use [100, 250, 40], first with simpleLine, then with taxLine.
//
// TODO: Define everything, then print:
// 1. $100
// 2. $250
// 3. $40
// Item 1: 120 with tax
// Item 2: 300 with tax
// Item 3: 48 with tax

function taxCalc(n:number):number{
    return n+n*20/100
}
function simpleLine(n:number ,index:number):string 
{
    return index+"." +"$"+n
}

function buildLines(
  prices: number[],
  op: (a: number, z: number) => string   // 1. change number to string
): string[] {                             // 2. add the return type
  const lines: string[] = [];             // 3. make an empty array

  for (let i = 0; i < prices.length; i++) {
    lines.push(op(prices[i], i + 1));     // 4. push the result of the callback
  }

  return lines;                           // 5. return after the loop
}
function taxLine(n:number,index:number):string
{ 
       return "Item" +index +"$"+taxCalc(n) +"with tax"

}