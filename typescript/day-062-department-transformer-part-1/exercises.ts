// =====================================================================
// DAY 62 - DEPARTMENT TRANSFORMER, PART 1    (topic: naming a shape)
// Run:    npx tsx day62.ts
// Check:  npx tsc --noEmit --strict day62.ts
// =====================================================================
//
// STARTING DATA
//   Remove the // in front of these lines to use them.
//   Write your type ABOVE the data.
//
const employees: Employee[] = [
  { id: 1, name: "Ana", department: "Sales", salary: 4000, active: true },
  { id: 2, name: "Ben", department: "Support", salary: 3200, active: true },
  { id: 3, name: "Cara", department: "Sales", salary: 4500, active: false },
  { id: 4, name: "Dan", department: "Engineering", salary: 6000, active: true },
  { id: 5, name: "Eve", department: "Support", salary: 3400, active: true },
];
type Employee = {
  id: number;
  name: string;
  department: string;
  salary: number;
  active: boolean;
};

// =====================================================================
// PROJECT                                                        (CORE)
// =====================================================================
// GOAL: describe an employee once with a type, then print a staff
//       report.
//
// STEPS
//   1. Create a type named Employee. It has five properties:
//      id, name, department, salary, active.
//      Look at the data to see what kind of value each one holds.
//   2. Tell TypeScript that the list holds employees.
//   3. Write a function. It receives ONE employee and gives back text:
//      name, department and salary, as in the expected output.
//   4. Use the function to print a line for every employee.
//   5. Print how many employees are active.
//   6. Print the salaries of the active employees added together.
//
// RULES
//   - The function RETURNS the text. The printing happens outside it.
//   - All five employees get a line, also Cara, who is not active.
//   - Only the last two lines leave Cara out.
//
// NOTE: "payroll" means all the salaries added together.
//
function displayText(emp: Employee) {
  return emp.name + "(" + emp.department + ") :" + emp.salary;
}
let activeEmployees = 0;
let activePayroll = 0;
for (const e of employees) {
  console.log(displayText(e));
  if (e.active == true) {
    activeEmployees++;
    activePayroll = activePayroll + e.salary;
  }
}
console.log("Active employees:", activeEmployees);
console.log(" Active payroll:", activePayroll);
// EXPECTED OUTPUT
//   Ana (Sales): 4000
//   Ben (Support): 3200
//   Cara (Sales): 4500
//   Dan (Engineering): 6000
//   Eve (Support): 3400
//   Active employees: 4
//   Active payroll: 16600
//
// CHECK
//   - Put Ana's salary in quotes: TypeScript shows an error. Undo it.
//   - Make Eve not active: the last lines become 3 and 13200. Undo it.

// write your code here

// =====================================================================
// CHALLENGE 1 - SALES TEAM                                       (CORE)
// =====================================================================
// GOAL: practise a shape that is written on the spot, without a name.
//
// STEPS
//   1. Write a function that needs only a name and a salary, and gives
//      back text. Write that small shape directly in the function's
//      brackets. Do not create a new type for it.
//   2. Print its text for every employee in Sales.
//
// NOTE: active or not does not matter here, so Cara is included.
// NOTE: you may hand a whole employee to this function.
//
function SaledDepartment(emp: Employee, dept: string) {
  if (emp.department == dept) {
    return emp.name + " earns " + emp.salary;
  }
}
for (const e of employees) {
  if (e.department == "Sales") {
    console.log(SaledDepartment(e, "Sales"));
  }
}
// EXPECTED OUTPUT
//   Ana earns 4000
//   Cara earns 4500

// write your code here

// =====================================================================
// CHALLENGE 2 - HIGHEST PAID                                     (CORE)
// =====================================================================
// GOAL: find the ACTIVE employee with the highest salary.
//
// RULE: remember the whole employee, in one variable, not the name and
//       the salary separately.
//
let highestPaidSalary = 0;
let highestPaidEmpName = "";
function HighestPaid(emp: Employee[]) {
  for (const e of emp) {
    if (e.active === true && e.salary > highestPaidSalary) {
      highestPaidSalary = e.salary;
      highestPaidEmpName = e.name;
    }
  }
  return "Highest paid:" + highestPaidEmpName + "(" + highestPaidSalary + ")";
}
// NOTE: do not name a variable "top". The browser already uses it.
//
// EXPECTED OUTPUT
//   Highest paid: Dan (6000)
//
// CHECK: Dan wins with or without the "active" rule, so test it.
//        Make Cara's salary 9000: it must still say Dan. Undo it.

// write your code here

// =====================================================================
// CHALLENGE 3 - UNREAD BOOKS                         (OPTIONAL STRETCH)
// =====================================================================
// GOAL: make your own type and a list of it, from nothing.
type Book={
    title:string,
    pages:number,
    read:boolean
}
const books: Book[] = [
  { title: "Dune", pages: 412, read: true },
  { title: "Emma", pages: 320, read: false },
  { title: "Ulysses", pages: 730, read: false },
];
let unreadBooks =0
let totalPages=0
for( const b of books)
{
    if(b.read==false)
    {
     unreadBooks++
     totalPages=totalPages+b.pages
    }
}
console.log("Unread books: ", unreadBooks)
console.log("Pages to go:",totalPages)
//
// STEPS
//   1. Create a type named Book: title, pages, and if it is read.
//   2. Make a list of these three books:
//        title     pages   read
//        Dune      412     yes
//        Emma      320     no
//        Ulysses   730     no
//   3. Print how many books are not read.
//   4. Print the pages of those unread books added together.
//
// EXPECTED OUTPUT
//   Unread books: 2
//   Pages to go: 1050

// write your code here

// =====================================================================
// CHALLENGE 4 - OPEN COURSES                         (OPTIONAL STRETCH)
// =====================================================================
// GOAL: print all open courses on ONE line, then their credits.
//
// STEPS
//   1. Create a type named Course: code, credits, and if it is open.
//   2. Make a list of these four courses:
//        code    credits   open
//        CS101   4         yes
//        MA201   3         no
//        PH110   5         yes
//        EN105   2         yes
//   3. Write a function: it receives one course and gives back text,
//      for example: CS101 (4 credits)
//   4. Print the texts of the open courses on one line, with a comma
//      and a space between them.
//   5. Print the credits of the open courses added together.
//
// NOTE: do not name a variable "open". The browser already uses it.
//
type Course={
    code:string,
    credits:number,
    open:boolean
}
const courses: Course[] = [
  { code: "CS101", credits: 4, open: true },
  { code: "MA201", credits: 3, open: false },
  { code: "PH110", credits: 5, open: true },
  { code: "EN105", credits: 2, open: true },
];
let totalcredits=0
let text:string[]=[]
for( const c of courses)
{
    if(c.open==true)
    {
       text.push(c.code+"("+c.credits+" credits)")
        totalcredits=totalcredits+c.credits
    }
}
console.log(text.join('',))
console.log("Open credits:" ,totalcredits)

// EXPECTED OUTPUT
//   CS101 (4 credits), PH110 (5 credits), EN105 (2 credits)
//   Open credits: 11

// write your code here
