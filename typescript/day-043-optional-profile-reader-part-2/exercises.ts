// Day 43 Exercises: Optional Properties and Safe Access
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day43-exercises.ts

// ============================================================
// MAIN PROJECT: Profiles with Missing Parts
// ============================================================
// Goal: handle people whose age or address may be missing.
//
// General rules
// - Every parameter and return value must have a type.
// - Some parts of a profile may be missing, so they are optional.
// - Use these four profiles:
//     Ana  (age 30, city Paris)
//     Ben  (no age, city Rome)
//     Cara (age 25, no address)
//     Dan  (nothing but a name)
//

type Profile = {
  name: string;
  age?: number;
  address?: { city: string };
};

const profiles: Profile[] = [
  { name: "Ana", age: 30, address: { city: "Paris" } },
  { name: "Ben", address: { city: "Rome" } },
  { name: "Cara", age: 25 },
  { name: "Dan" },
];
let knownAge=0
let avgage=0
let cities:string[]=[]
for( const p of profiles)
{
console.log(p.name, p.age??"unknown", p.address?.city??"unknown")
    

    if(p.age!==undefined)
    {
       knownAge++
       avgage=avgage+p.age

    }
    if(p.address?.city!==undefined)
    {
     cities.push(p.address.city)
    }
}
 console.log("known ages:", knownAge)
 console.log("Average ages:",avgage/knownAge)
 console.log("Cities:",cities)
// Steps:
//   1. Print one line per person in this format:
//        <name>, age <age>, city <city>
//      Use "unknown" for any missing age or city.
//   2. Print how many ages are known.
//   3. Print the average of the known ages.
//   4. Print the list of known cities, joined with ", ".
//
// TODO: Define everything, then print:
// Ana, age 30, city Paris
// Ben, age unknown, city Rome
// Cara, age 25, city unknown
// Dan, age unknown, city unknown
// Known ages: 2
// Average age: 27.5
// Cities: Paris, Rome

// ============================================================
// CHALLENGE 1: Discount Price
// ============================================================
// Goal: Use an optional property with a default.
//
type Prod = { name: string; price: number; discount?: number };
//
const p: Prod[] = [
  { name: "Pen", price: 10, discount: 2 },
  { name: "Book", price: 20 },
  { name: "Bag", price: 50, discount: 0 },
];
// Products:
//   Pen  (price 10, discount 2)
//   Book (price 20, no discount)
//   Bag  (price 50, discount 0)
//
// For each, print: <name>: <price minus discount>
// A missing discount counts as 0.
//
// TODO: Define everything, then print:
// Pen: 8
// Book: 20
// Bag: 50

for (const prod of p) {
  if (prod.discount !== undefined) {
    console.log(prod.name + " : " + (prod.price - prod?.discount));
  } else {
    console.log(prod.name + " : " + prod.price);
  }
}

// ============================================================
// CHALLENGE 2: Email or None
// ============================================================
// Goal: Read through an optional object.
//
type User = { name: string; contact?: { email: string } };
//
const user: User[] = [
  {
    name: "Ana",
    contact: { email: "ana@mail.com" },
  },
  { name: "Ben" },
];
for( const u of user)
{
    if(u.contact!==undefined)
    {
        console.log(u.name +" : "+u.contact?.email)
    }
    else
    {
        console.log(u.name +":"+"no contact")
    }
}
// Users:
//   Ana (email ana@mail.com)
//   Ben (no contact)
//
// For each, print: <name>: <email>   or   <name>: no email
//
// TODO: Define everything, then print:
// Ana: ana@mail.com
// Ben: no email

// ============================================================
// CHALLENGE 3: ?? or || (OPTIONAL STRETCH)
// ============================================================
// Goal: See the difference between the two defaults.
//
const volumes: (number | undefined)[] = [30, 0, undefined];
for( let i=0;i<volumes.length;i++)
{
    if (volumes[i]!==undefined)
    {
       
        if(volumes[i]==0)
        {
            console.log(volumes[i] +"=>"+volumes[i] +" and" +50)
        }
         else
        {
            console.log(volumes[i] +"=>"+volumes[i] +" and"+volumes[i])
        }
    }   
        else
        {
            console.log(undefined +"=>" +50 +" and"+50)
        }
    
}
const volume: (number | undefined)[] = [30, 0, undefined];

for (const v of volume) {
  console.log(`${v} -> ${v ?? 50} and ${v || 50}`);
}
//
// For each value v, print one line:
//   <v> -> <v with ?? default 50> and <v with || default 50>
// Print the original value v using a template literal.
//
// TODO: Define everything, then print:
// 30 -> 30 and 30
// 0 -> 0 and 50
// undefined -> 50 and 50

// ============================================================
// CHALLENGE 4: Order Notes (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine optional properties, guards, loops and totals.
//
type Order = {
  id: number;
  amount: number;
  coupon?: { code: string; percent: number };
  note?: string;
}
//
// Orders:
//   id 1, amount 100, coupon SAVE10 (10 percent)
//   id 2, amount 80,  note "gift"
//   id 3, amount 50,  no extras
//
const orders: Order[] = [
  { id: 1, amount: 100, coupon: { code: "SAVE10", percent: 10 } },
  { id: 2, amount: 80, note: "gift" },
  { id: 3, amount: 50 },
];
let sum=0
for( const ord of orders)
{
    if(ord.coupon!==undefined)
    {
        console.log("Order"+ord.id +" : "+(ord.amount-ord.amount*(ord.coupon.percent/100)) +"("+ord.coupon?.code+")")
        sum=sum+(ord.amount-ord.amount*(ord.coupon.percent/100))
    }
    else
    {
        if(ord.note!==undefined)
        {
            console.log("Order"+ord.id +" : "+(ord.amount)+"["+ord.note+"]")
            sum=sum+ord.amount
        }
        else
        {
            console.log("Order"+ord.id +" : "+(ord.amount))
            sum=sum+ord.amount
        }
    }
}console.log("Sum:",sum)
// For each order print: Order <id>: <final amount>
//   - final amount = amount minus the coupon percent (if any)
//   - add (<code>) at the end if there is a coupon
//   - add [<note>] at the end if there is a note
// Finally print the sum of all final amounts.
//
// TODO: Define everything, then print:
// Order 1: 90 (SAVE10)
// Order 2: 80 [gift]
// Order 3: 50
// Sum: 220
