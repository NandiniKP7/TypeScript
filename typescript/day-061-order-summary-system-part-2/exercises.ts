// =====================================================================
// DAY 61 - ORDER SUMMARY SYSTEM, PART 2    (topic: objects in objects)
// Run:    npx tsx day61.ts
// Check:  npx tsc --noEmit --strict day61.ts
// =====================================================================
//
// STARTING DATA
//   Remove the // in front of these lines to use them.
//
const orders = [
  {
    id: 1,
    customer: { name: "Ana", city: "Oslo" },
    shipped: true,
    items: [
      { name: "Pen", price: 2, quantity: 5 },
      { name: "Notebook", price: 4, quantity: 2 },
    ],
  },
  {
    id: 2,
    customer: { name: "Ben", city: "Bergen" },
    shipped: false,
    items: [{ name: "Backpack", price: 35, quantity: 1 }],
  },
  {
    id: 3,
    customer: { name: "Cara", city: "Oslo" },
    shipped: true,
    items: [
      { name: "Lamp", price: 20, quantity: 2 },
      { name: "Pen", price: 2, quantity: 10 },
      { name: "Desk", price: 90, quantity: 1 },
    ],
  },
];
//
// EXPECTED OUTPUT
//   Order 1 (Ana, Oslo): 2 item(s), total 18, shipped
//   Order 2 (Ben, Bergen): 1 item(s), total 35, waiting
//   Order 3 (Cara, Oslo): 3 item(s), total 150, shipped
//   Waiting to ship: 1
//   Largest order: 3 with total 150
let total;
let shipment;
for (const ord of orders) {
  total = 0;
  for (let i = 0; i < ord.items.length; i++) {
    let cost = ord.items[i].price * ord.items[i].quantity;
    total = total + cost;
  }
  if (ord.shipped) {
    shipment = "shipped";
  } else {
    shipment = "waiting";
  }
  console.log(
    "Order " + ord.id + "(" + ord.customer.name,
    +ord.customer.city + ") :" + ord.items.length + "item(s)",
    "total" + total,
    shipment,
  );
}

// HOW THE DATA IS LAYERED
//   orders            a list
//     one order       id, customer, shipped, items
//       customer      one object: name, city
//       items         a list: each item has name, price, quantity

// =====================================================================
// PROJECT                                                        (CORE)
// =====================================================================
// GOAL: print one line per order, then two summary lines.
//
// STEPS
//   1. Work out the total of each order.
//      One item costs price times quantity. Add up all its items.
//   2. Print one line per order: id, customer name, customer city,
//      number of items, total, status.
//   3. Print how many orders are still waiting.
//   4. Print the order with the biggest total: its id and its total.

//
// RULES
//   - Every order's total starts again from 0.
//   - The status is "shipped" or "waiting". It comes from the
//     true/false value in the data.
//   - Every number comes from the data. Never type a result yourself.
//
// NOTE - "number of items"
//   Count the entries in the list, not the quantities.
//   Order 1 has 2 items (Pen and Notebook), not 7.
//
// NOTE - "keep the totals"
//   The biggest order needs the totals from step 1. You may compare
//   them during the same loop, or save them and compare afterwards.
//   Both are correct.
//
// EXPECTED OUTPUT
//   Order 1 (Ana, Oslo): 2 item(s), total 18, shipped
//   Order 2 (Ben, Bergen): 1 item(s), total 35, waiting
//   Order 3 (Cara, Oslo): 3 item(s), total 150, shipped
//   Waiting to ship: 1
//   Largest order: 3 with total 150
//
// CHECK
//   - Totals of 18, 53, 203 mean the total did not restart.
//   - Make Ben's order shipped in the data: the line becomes
//     "Waiting to ship: 0". Then change it back.

// write your code here

// =====================================================================
// CHALLENGE 1 - ORDERS FROM OSLO                                 (CORE)
// =====================================================================
// GOAL: find the orders whose customer lives in Oslo.
//
let OsloOrders = 0;
for (const ord of orders) {
  if (ord.customer.city == "Oslo") {
    OsloOrders++;
    console.log("Order" + ord.id + "for " + ord.customer.name);
  }
}
console.log(OsloOrders);
// STEPS
//   1. Print how many there are.
//   2. Print one line for each of them: order id and customer name.
//
// NOTE: the count is printed BEFORE the lines, so you must know it
//       before you print the first line.
//
// EXPECTED OUTPUT
//   Oslo orders: 2
//   Order 1 for Ana
//   Order 3 for Cara

// write your code here

// =====================================================================
// CHALLENGE 2 - DEAREST ITEM                                     (CORE)
// =====================================================================
// GOAL: look at every item of every order. Print the one with the
//       highest price, and the id of the order it is in.
//
// NOTE: "dearest" means most expensive. Compare the price of ONE piece.
//       The quantity does not matter here.
//
// NOTE: an item does not know which order it belongs to.
//
// EXPECTED OUTPUT
//   Dearest item: Desk at 90 (order 3)

// write your code here
let highestPrice = 0;
let itemName = "";
let order = 0;
for (const ord of orders) {
  for (let j = 0; j < ord.items.length; j++) {
    if (highestPrice < ord.items[j].price) {
      highestPrice = ord.items[j].price;
      itemName = ord.items[j].name;
      order = ord.id;
    }
  }
}
console.log(highestPrice);
console.log(itemName);
console.log(order);

// =====================================================================
// CHALLENGE 3 - SHIPPED AND WAITING MONEY            (OPTIONAL STRETCH)
// =====================================================================
// GOAL: print two sums: the money in shipped orders, and the money in
//       waiting orders.
//
// EXPECTED OUTPUT
//   Shipped total: 168
//   Waiting total: 35

// write your code here

// =====================================================================
// CHALLENGE 4 - CLASS REPORT                         (OPTIONAL STRETCH)
// =====================================================================
// GOAL: print the average score of each active class, then the best
//       student among the active classes.
//
// NEW DATA (remove the // to use it)
//
// const classes = [
//   { room: "A1", active: true, students: [{ name: "Ana", score: 90 }, { name: "Ben", score: 70 }] },
//   { room: "B2", active: false, students: [{ name: "Cara", score: 99 }] },
//   { room: "C3", active: true, students: [{ name: "Dan", score: 60 }, { name: "Eve", score: 85 }, { name: "Fay", score: 80 }] },
// ];
//
// RULES
//   - A class that is not active is skipped completely: no line, and
//     its students do not count for the best student.
//   - Average = all scores of the class added up, divided by the number
//     of students in that class.
//
// EXPECTED OUTPUT
//   A1: average 80
//   C3: average 75
//   Top student: Ana (90)

// write your code here
