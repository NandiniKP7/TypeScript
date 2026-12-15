// Day 51 Exercises: Narrowing with ===, in and Array.isArray
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day51-exercises.ts
// Type check: npx tsc --noEmit --strict day51-exercises.ts

// ============================================================
// MAIN PROJECT: Payment Requests
// ============================================================
// Goal: process payment requests whose amount, method and note come
// in different shapes.
//
// General rules
// - Every parameter and return value must have a type.
// - No any anywhere.
// - Use these five requests, in this order:
//     #1  cash      amount 25                    note "paid at desk"
//     #2  card      amount ["10", "20", "x"]     no note
//     #3  transfer  amount "$100"                note null
//     #4  card      amount -4                    no note
//     #5  card      amount []                    no note
//
// Rules
// - Amount can be a number, a text, or a list of texts (card parts).
//     - Number: usable if finite and above 0.
//     - Text: trim it, remove a leading $, convert to a number,
//       then the same rule.
//     - List: add up the usable parts. Count how many parts there
//       are and how many were invalid.
// - The total is the usable amount. If it is not above 0, the line is
//   "no valid amount".
// - Fee by method: cash 0, card 2 percent of the total, transfer 1.
// - The note is optional (may be missing or null). Show it in
//   parentheses only when it is text.
// - Only lists show the parts count, in square brackets.
// - Collected = the sum of (total + fee) of the valid requests.
//
// Line formats
//   valid:   #<id> <method>: <total> + fee <fee> = <total + fee>
//            then (<note>) if there is a note,
//            then [<n> parts, <m> invalid] if the amount was a list
//   invalid: #<id> <method>: no valid amount
//            then [<n> parts, <m> invalid] if the amount was a list
//
// TODO: Define everything, then print:
// #1 cash: 25 + fee 0 = 25 (paid at desk)
// #2 card: 30 + fee 0.6 = 30.6 [3 parts, 1 invalid]
// #3 transfer: 100 + fee 1 = 101
// #4 card: no valid amount
// #5 card: no valid amount [0 parts, 0 invalid]
// Collected: 156.6

// ============================================================
// CHALLENGE 1: Delivery Price
// ============================================================
// Goal: Narrow exact words with ===.
//
type Speed = "slow" | "normal" | "fast";
//
function deliveryPrice(speed: Speed): number {
  if (speed == "slow") {
    return 3;
  } else if (speed == "normal") {
    return 5;
  } else if (speed == "fast") {
    return 9;
  }
  return 0;
}
//   - slow 3, normal 5, fast 9
//
// Print the price for each speed.
//
// TODO: Define the type and function, then print:
// 3
// 5
// 9

// ============================================================
// CHALLENGE 2: Contact Line
// ============================================================
// Goal: Narrow an object union with in.
//
type Email = { email: string };
type Phone = { phone: string };
//
function contactLine(c: Email | Phone): string {
  if ("email" in c) {
    return "Email-->" + c.email;
  } else if ("phone" in c) {
    return "Phone--->" + c.phone;
  }
  return "0";
}
//   - Email -> "email <address>"
//   - Phone -> "phone <number>"
//
// Print the line for: { email: "a@x.com" } and { phone: "555-1234" }
//
// TODO: Define everything, then print:
// email a@x.com
// phone 555-1234

// ============================================================
// CHALLENGE 3: One or Many (OPTIONAL STRETCH)
// ============================================================
// Goal: Use Array.isArray with a union.
//
function total(input: number | number[]): number {
  let total;
  if (Array.isArray(input)) {
    total = input.reduce((sum, r) => sum + r, 0);
  } else {
    total = input;
  }
  return total;
}
//   - A number: returns it.
//   - A list: returns the sum of the list.
//
// Print: total(5), total([1, 2, 3]), total([])
//
// TODO: Define total, then print:
// 5
// 6
// 0

// ============================================================
// CHALLENGE 4: Order Lines (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine ===, in, Array.isArray and a total.
//
type Shipping = "pickup" | "post";
type Order = {
  id: number;
  shipping: Shipping;
  items: number | number[];
  coupon?: string;
};
//   (items are prices)
//
// Rules
//   - Shipping cost: pickup 0, post 4.
//   - Coupon "HALF" halves the item total (before shipping).
//   - Any other coupon, or none, changes nothing.
//   - Order total = (item total after coupon) + shipping.
//
let Orders: Order[] = [
  { id: 1, shipping: "post", items: [10, 20] },
  { id: 2, shipping: "pickup", items: 50, coupon: "HALF" },
  { id: 3, shipping: "post", items: [], coupon: "OTHER" },
];

// Print "Order <id>: <total>" for each, then "Sum: <all totals>".
//
function summary(Ords: Order): number  {
  let items = Ords.items;

  let total:number=0;
  if (Array.isArray(items)) {
    total = items.reduce((sum, i) => sum + i, 0);
  } else if ("coupon" in Ords) {
    if (Ords.coupon == "HALF") {
      if (!Array.isArray(items) && Number.isFinite(items)) {
        total = items / 2 ;
      }
    }
     else if (Ords.coupon == "OTHER") {
      if (Array.isArray(items) && items.length <= 0) {
        total = 0;
      }
    }
  } else {
    if (typeof items == "number") {
      total = items;
    }
  }
  if(Ords.shipping=="pickup")
  {
    total =total
  }
 
  else
  {
    total=total+4
  }
  return  total;
  
}
let grandtotal=0
for (let i = 0; i < Orders.length; i++) {
  
  grandtotal=grandtotal+summary(Orders[i])
  console.log("Order"+ Orders[i].id +":"+summary(Orders[i]))
}
console.log("sum:" +grandtotal)
// TODO: Define everything, then print:
// Order 1: 34
// Order 2: 25
// Order 3: 4
// Sum: 63
