// Day 44 Exercises: Removing any
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day44-exercises.ts
// Type check: npx tsc --noEmit --strict day44-exercises.ts


// ============================================================
// MAIN PROJECT: Order Report (no any)
// ============================================================
// Goal: rewrite an old program so it has NO any at all, and the
// output stays exactly the same.
//
// First, run the old version once to see its output.
//
// The old program:
//
type Order={id:number, customer:string, total:number,paid:boolean}
  const orders: Order[] = [
    { id: 1, customer: "Ana", total: 40, paid: true },
    { id: 2, customer: "Ben", total: 25.5, paid: false },
    { id: 3, customer: "Cara", total: 60, paid: true },
  ];
//
  function paidTotal(list: Order[]):number {
    let sum = 0;
    for (const o of list) {
      if (o.paid) {
        sum += o.total;
      }
    }
    return sum;
  }

  function labe(o: Order): string {
    return o.customer + " owes " + (o.paid ? 0 : o.total);
  }

  for (const o of orders) {
    console.log(labe(o));
  }
  console.log("Paid total:", paidTotal(orders));

// Rules for your rewrite
// - No any anywhere.
// - Every parameter and return value has a real type.
// - Variables that already have a value need no type.
// - Describe one order with its own type.
//
// TODO: Rewrite it, then print:
// Ana owes 0
// Ben owes 25.5
// Cara owes 0
// Paid total: 100



// ============================================================
// CHALLENGE 1: Remove the Unneeded any
// ============================================================
// Goal: Spot an any that TypeScript can infer.
//
// Remove every ": any" in this code WITHOUT adding any other type,
// except where TypeScript really needs one. Keep the output.
//
  let count = 0;
  const label= "Items";
  function show(text:string|number) {
    console.log(text);
  }
  count = count + 3;
  show(label + ": " + count);
//
// TODO: Rewrite it, then print:
// Items: 3



// ============================================================
// CHALLENGE 2: Precise Parameters
// ============================================================
// Goal: Replace any with real types on a function.
//
// Rewrite this with no any. The function accepts a list of numbers
// and a number, and returns a list of numbers.
//
 function scale(list: number[], factor: number): number[] {
    return list.map((n) => n * factor);
  }
  console.log(scale([1, 2, 3], 10));
//
// TODO: Rewrite it, then print:
// [ 10, 20, 30 ]



// ============================================================
// CHALLENGE 3: Catch the Typo (OPTIONAL STRETCH)
// ============================================================
// Goal: Let types find a bug.
//
// This program prints undefined where a name should be:
type User={name:string, age:number}
  const users: User[] = [
    { name: "Ana", age: 31 },
    { name: "Ben", age: 27 },
  ];
  for (const u of users) {
    console.log(u.name, u.age);
  }
//
// Steps:
//   1. Add a type that describes one user, and use it for the list.
//   2. Run: npx tsc --noEmit --strict day44-exercises.ts
//   3. Read the compiler error to find the typo, then fix it.
//
// TODO: After the fix, print:
// Ana 31
// Ben 27



// ============================================================
// CHALLENGE 4: Stock Cleanup (OPTIONAL STRETCH)
// ============================================================
// Goal: Clean a whole program, including an optional property.
//
// Rewrite this with no any. Some items have no note, so that
// property must be optional. Keep the output.
//
type Stock={ name:string,qty:number,note?:string}
  const stock: Stock[] = [
    { name: "Cable", qty: 4, note: "fragile" },
    { name: "Mouse", qty: 10 },
  ];
  function totalQty(items: Stock[]): number {
    let total = 0;
    for (const i of items) {
      total += i.qty;
    }
    return total;
  }
  for (const item of stock) {
    console.log(item.name + ": " + item.qty + " (" + (item.note ?? "none") + ")");
  }
  console.log("Total:", totalQty(stock));

// TODO: Rewrite it, then print:
// Cable: 4 (fragile)
// Mouse: 10 (none)
// Total: 14