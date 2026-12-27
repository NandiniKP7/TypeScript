// =====================================================================
// DAY 63 - DEPARTMENT TRANSFORMER, PART 2   (topic: types inside types)
// Run:    npx tsx day63.ts
// Check:  npx tsc --noEmit --strict day63.ts
// =====================================================================
//
// STARTING DATA
//   Remove the // in front of these lines to use them.
//   Write your types ABOVE the data.
//
type Contact={
    email:string,
    city:string
}
type Employee={
    id:number,
     name:string,
     department:string,
     contact:Contact,
     skills:string[]
}
const employees = [
  { id: 1, name: "Ana", department: "Sales", contact: { email: "ana@corp.com", city: "Oslo" }, skills: ["excel", "negotiation"] },
  { id: 2, name: "Ben", department: "Support", contact: { email: "ben@corp.com", city: "Bergen" }, skills: ["empathy"] },
  { id: 3, name: "Cara", department: "Sales", contact: { email: "cara@corp.com", city: "Oslo" }, skills: ["excel", "sql", "crm"] },
  { id: 4, name: "Dan", department: "Engineering", contact: { email: "dan@corp.com", city: "Trondheim" }, skills: ["typescript", "sql", "testing", "git"] },
];
//
// HOW ONE EMPLOYEE IS LAYERED
//   id, name, department     simple values
//   contact                  one object: email, city
//   skills                   an array of texts


// =====================================================================
// PROJECT                                                        (CORE)
// =====================================================================
// GOAL: describe an employee with two types, one inside the other, then
//       print a staff report.
//
// STEPS
//   1. Create a type named Contact, for the email and the city.
//   2. Create a type named Employee. It uses Contact for one of its
//      properties, and it has an array of texts for the skills.
//   3. Tell TypeScript that the array holds employees.
//   4. Write a function. It receives ONE employee and gives back text:
//      name, email, city and all the skills, as in the expected output.
//   5. Print that text for every employee.
//   6. Print how many employees live in Oslo.
//   7. Print the employee who has the most skills, and how many.
//
// RULES
//   - The function RETURNS the text. The printing happens outside it.
//   - "Most skills" means the longest skills array.
//
let osoloemp=0
let highestskills=0
let highestskillsName=''
for (const e of employees)
{
    console.log(e.name+"<" +e.contact.email +">. from" +e.contact.city +"|skills:"+e.skills.join(","))
    if(e.contact.city=="Oslo")
    {
        osoloemp++
    }
    if(e.skills.length>highestskills)
    {
    highestskills=e.skills.length
    highestskillsName=e.name
    }
}
console.log("Osolo city:", osoloemp)
console.log(" Most skills:"+highestskillsName +"("+highestskills+")")
// EXPECTED OUTPUT
//   Ana <ana@corp.com> from Oslo | skills: excel, negotiation
//   Ben <ben@corp.com> from Bergen | skills: empathy
//   Cara <cara@corp.com> from Oslo | skills: excel, sql, crm
//   Dan <dan@corp.com> from Trondheim | skills: typescript, sql, testing, git
//   People in Oslo: 2
//   Most skills: Dan (4)
//
// CHECK
//   - Dan is LAST in the array, so code that always keeps the last
//     person looks right too. Test it: give Ben five skills. It must
//     say "Most skills: Ben (5)". Undo it.
//   - Remove Ben's city: TypeScript shows an error that names 'city'.
//     Undo it.

// write your code here



// =====================================================================
// CHALLENGE 1 - SALES TEAM                                       (CORE)
// =====================================================================
// GOAL: print the names of everyone in Sales, on ONE line.
//
// NOTE: there is a comma and a space between the names, but none after
//       the last name.
//
let names:string[]=[]
for (const e of employees)
{
    if(e.department=="Sales")
    {
         names.push(e.name)
    }
}
console.log("Sales:", names.join(','))
// EXPECTED OUTPUT
//   Sales: Ana, Cara

// write your code here



// =====================================================================
// CHALLENGE 2 - SKILL COUNT                                      (CORE)
// =====================================================================
// GOAL: count all the skills in the company, then the average.
//
// STEPS
//   1. Add up how many skills each employee has. Print the sum.
//   2. Print the average number of skills per employee.
//
// NOTE: a skill that two people have counts twice (excel and sql).
//
// EXPECTED OUTPUT
//   Total skills: 10
//   Average skills: 2.5

// write your code here
let totalskills=0

for(const e of employees)
{
    totalskills=totalskills+e.skills.length
}
let averageskills =totalskills/employees.length

console.log("Total skills:" ,totalskills)
console.log("Average skills:" ,averageskills)
// =====================================================================
// CHALLENGE 3 - BOXES                                (OPTIONAL STRETCH)
// =====================================================================
// GOAL: print the area of each box, then the box with the biggest area.
//
// STEPS
//   1. Create a type named Dimensions: width and height.
//   2. Create a type named Box: a label, and a size. The size uses
//      Dimensions.
//   3. Make an array of these three boxes:
//        label    width   height
//        small    2       3
//        large    10      4
//        tall     3       9
//   4. Write a function: it receives one box and gives back its area
//      (width times height).
//   5. Print one line per box.
//   6. Print the label of the box with the biggest area.
//
// EXPECTED OUTPUT
//   small: 6
//   large: 40
//   tall: 27
//   Biggest: large

// write your code here



// =====================================================================
// CHALLENGE 4 - ORDERS BY CITY                       (OPTIONAL STRETCH)
// =====================================================================
// GOAL: print the total of each order, then the total for Oslo.
//
// STEPS
//   1. Create three types:
//        Item       name, price, quantity
//        Customer   name, city
//        Order      id, one customer, an array of items
//   2. Make an array of these three orders:
//        order   customer        items (price x quantity)
//        1       Ana, Oslo       Pen 2 x 5, Lamp 20 x 1
//        2       Ben, Bergen     Desk 90 x 1
//        3       Cara, Oslo      Pen 2 x 20
//   3. Write a function: it receives one order and gives back its total.
//   4. Print one line per order.
//   5. Print the totals of the Oslo orders added together.
//
// EXPECTED OUTPUT
//   Order 1 for Ana: 30
//   Order 2 for Ben: 90
//   Order 3 for Cara: 40
//   Oslo total: 70

// write your code here