// Day 39 Exercises: Search Utility, part 2
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day39-exercises.ts

// ============================================================
// MAIN PROJECT: Search Utility, part 2
// ============================================================
// Goal: one overloaded function with four forms, plus a helper.
//
// General rules
// - Every parameter and return value must have a type.
// - Use this type and data:
//
type Product = { id: number; name: string; price: number };

const products: Product[] = [
  { id: 1, name: "Pen", price: 3 },
  { id: 2, name: "Pencil Case", price: 8 },
  { id: 3, name: "Notebook", price: 12 },
  { id: 4, name: "Desk Lamp", price: 35 },
  { id: 5, name: "Stapler", price: 9 },
];
//
// ------------------------------------------------------------
// PART 1: Write the overloaded function search (four forms)
// ------------------------------------------------------------
// 1. search(query: string): Product[]
//    - Returns products whose name CONTAINS the query.
//    - Upper or lower case does not matter.

function search(query: string): Product[];

//
function search(query: string, limit: number): Product[];
//    - Same as form 1, but returns AT MOST limit products
//      (the first ones that match).
//
function search(minPrice: number, maxPrice: number): Product[];
//    - Returns products with a price from minPrice to maxPrice,
//      BOTH included.
//
function search(ids: number[]): string[];
//    - Returns the NAMES (text, not Product objects) of the
//      products with those ids.
//    - Keeps the order of the ids list, not the order of products.
//    - Skips ids that do not exist.
//
// The implementation must accept every form. Forms 1 and 2 share the
// first parameter type (string); forms 2 and 3 both have a second
// number, but mean different things depending on the first argument.
//
function search(
  first: string | number | number[],
  second?: number,
): string[] | Product[] {
  let queryResult: Product[] = [];
  let limitResult: Product[] = [];
  let minResult: Product[] = [];
  let indexResult: string[] = [];
  if (typeof first == "string" && second === undefined) {
    for (const prod of products) {
      if (prod.name.toLowerCase().includes(first.toLowerCase())) {
        queryResult.push(prod);
      }
    }
    return queryResult;
  } else if (
    typeof first == "string" &&
    second !== undefined &&
    typeof second === "number"
  ) {
    for (const prod of products) {
      if (prod.name.toLowerCase().includes(first.toLowerCase())) {
        queryResult.push(prod);
      }
    }
    for (let i = 0; i < second && i < queryResult.length; i++) {
      limitResult.push(queryResult[i]);
    }
    return limitResult;
  }
  if (typeof first === "number" && typeof second === "number") {
    for (let i = 0; i < products.length; i++) {
      if (products[i].price >=first && products[i].price <=second) {
        minResult.push(products[i]);
      }
    }
    return minResult;
  }
  if (Array.isArray(first) && second === undefined) {
    for (let j = 0; j < first.length; j++) {
      for (let i = 0; i < products.length; i++) {
        if (first[j] == products[i].id) {
          indexResult.push(products[i].name);
        }
      }
    }
    return indexResult;
  }
  return[]
}
// ------------------------------------------------------------
// PART 2: Write a helper
// ------------------------------------------------------------
function names(list: Product[]): string | string[] {
  let result: string[] = [];
  if (list.length > 0) {
    for (let i = 0; i < list.length; i++) {
      result.push(list[i].name);
    }
    return result;
  } else {
    return "none";
  }
}
//   - list: an array of Product
//   - Returns the product names joined as: a, b
//   - Returns the text (none) for an empty list.
//
// ------------------------------------------------------------
// PART 3: Print
// ------------------------------------------------------------
// Use names(...) for the first five lines.
// The last line prints the PRICE of the first product returned by
// search(0, 5).
//
// TODO: Define everything, then print:
// search("pen") -> Pen, Pencil Case
// search("pen", 1) -> Pen
// search(5, 10) -> Pencil Case, Stapler
// search([4, 2]) -> Desk Lamp, Pencil Case
// search("zzz") -> (none)
// First product up to $5: 3
//
// Note: for search([4, 2]) the function returns string[] (names),
// so it does not go through names(list), which takes Product[].
// Decide how to print that line yourself.

// ============================================================
// CHALLENGE 1: Greeting Forms
// ============================================================
// Goal: Overloads that differ in argument count.
//
function greet(name: string): string;
//   - Returns: Hello, <name>
function greet(name: string, times: number): string[];
//   - Returns an array with that greeting repeated times times.
//   - times of 0 gives an empty array.
function greet(name: string, times?: number): string | string[] {
  if (times === undefined) {
    return "Hello," + name;
  }
  const str: string[] = [];
  for (let i = 0; i < times; i++) {
    str.push("Hello," + name);
  }
  return str;
}
console.log(greet("Ana"));
console.log(greet("Ana", 2).join("/"));
console.log(greet("Ben").toUpperCase());
console.log(greet("Ana", 0).length);
// Calls:
//   greet("Ana")
//   greet("Ana", 2) joined with " / "
//   greet("Ben") converted to upper case
//   the length of greet("Cara", 0)
//
// TODO: Define the overloads, then print:
// Hello, Ana
// Hello, Ana / Hello, Ana
// HELLO, BEN
// 0

// ============================================================
// CHALLENGE 2: Range
// ============================================================
// Goal: Optional second argument and a changing meaning.
//
function range(end: number): number[];
//   - Numbers from 0 up to end. The end is NOT included.
function range(start: number, end: number): number[];
//   - Numbers from start up to end. The end is NOT included.
function range(end: number, start?: number): number[] {
  let abc: number[] = [];
  if (start === undefined) {
    for (let i = 0; i < end; i++) {
      abc.push(i);
    }
    return abc;
  }
  let def: number[] = [];
  for (let i = start; i < end; i++) {
    def.push(i);
  }
  return def;
}
console.log(range(4).join(","));
console.log(range(5, 2).join(","));
console.log(range(3, 3).length);
// Calls:
//   range(4) joined with commas
//   range(2, 5) joined with commas
//   the length of range(3, 3)
//
// TODO: Define the overloads, then print:
// 0,1,2,3
// 2,3,4
// 0

// ============================================================
// CHALLENGE 3: Shorten (OPTIONAL STRETCH)
// ============================================================
// Goal: Three signatures and a helper function.
//
function cut(text: string, max: number) {
  let result;
  if (text.length <= max) {
    return text;
  } else {
    result = text.slice(0, max);
    return result + "...";
  }
}
//   - Returns the text unchanged if it has max letters or fewer.
//   - Otherwise returns the first max letters followed by ...

function shorten(text: string): string;
//   - Uses max 5.
function shorten(text: string, max: number): string;
function shorten(texts: string[]): string[];
//   - Max 5 for each text.
//
function shorten(text: string | string[], max?: number): string | string[] {
  let arr: string[] = [];
  if (Array.isArray(text)) {
    if (max === undefined) {
      for (let i = 0; i < text.length; i++) {
        arr.push(cut(text[i], 5));
      }
      return arr;
    } else if (max !== undefined) {
      for (let i = 0; i < text.length; i++) {
        arr.push(cut(text[i], 5));
      }
      return arr;
    }
  }
  if (typeof text === "string") {
    if (max !== undefined) {
      return cut(text, max);
    } else if (max == undefined) {
      return cut(text, 5);
    }
  }
  return [];
}
// Calls:
//   shorten("typescript")
//   shorten("typescript", 3)
//   shorten("hi")
//   shorten(["hello world", "hi"]) joined with " | "
//
// TODO: Define everything, then print:
// types...
// typ...
// hi
// hello... | hi
//
// Hint-free note: check the first expected line against your own
// output carefully: how many letters does the cut keep for max 5?

// ============================================================
// CHALLENGE 4: Order Finder (OPTIONAL STRETCH)
// ============================================================
// Goal: Four forms, including no arguments at all.
//
// Use:
//   type Order = { id: number; customer: string; total: number };
//
//   const orders: Order[] = [
//     { id: 1, customer: "Ana", total: 50 },
//     { id: 2, customer: "Ben", total: 120 },
//     { id: 3, customer: "Ana", total: 300 },
//     { id: 4, customer: "Cara", total: 75 },
//   ];
//
// findOrders(): Order[]
//   - Returns every order.
// findOrders(customer: string): Order[]
//   - Returns that customer's orders.
// findOrders(minTotal: number): Order[]
//   - Returns orders with a total of AT LEAST that amount.
// findOrders(ids: number[]): Order[]
//   - Returns the orders whose id is in the list, in the ORIGINAL
//     order of orders (not the order of the ids list).
//
// ids(list)  (helper)
//   - Returns the ids of an Order[] joined with commas.
//
// Calls:
//   findOrders()
//   findOrders("Ana")
//   findOrders(100)
//   findOrders([4, 2])
//   the length of findOrders("Zed")
//
// TODO: Define everything, then print:
// All: 1,2,3,4
// Ana: 1,3
// 100 or more: 2,3
// Ids 4 and 2: 2,4
// Nobody: 0
