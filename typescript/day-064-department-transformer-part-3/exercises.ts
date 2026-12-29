// day64.ts
// Run: npx tsx day64.ts      Check: npx tsc --noEmit --strict day64.ts

// ---- Given (copy exactly) ----
type Employee = {
  id: number;
  name: string;
  department: string;
  salary: number;
  active: boolean;
};

type DepartmentSummary = {
  department: string;
  headcount: number;
  payroll: number;
  names: string[];
};

const employees: Employee[] = [
  { id: 1, name: "Ana", department: "Sales", salary: 4000, active: true },
  { id: 2, name: "Ben", department: "Support", salary: 3200, active: true },
  { id: 3, name: "Cara", department: "Sales", salary: 4500, active: false },
  { id: 4, name: "Dan", department: "Engineering", salary: 6000, active: true },
  { id: 5, name: "Eve", department: "Support", salary: 3400, active: true },
];

// ---- PROJECT: Department transformer, part 3 ----
// Goal: turn the employees into one summary per department, sorted by payroll.
//
// 1. function summarize(list: Employee[]): DepartmentSummary[]
//    One summary per department, in the order the departments first appear
//    in the list. headcount = number of employees, payroll = sum of their
//    salaries, names = their names in list order.
//    Example: [Ana Sales 4000, Ben Support 3200, Eve Support 3400]
//    gives [ { department: "Sales", headcount: 1, payroll: 4000, names: ["Ana"] },
//            { department: "Support", headcount: 2, payroll: 6600, names: ["Ben", "Eve"] } ]
function summarize(list:Employee[]):DepartmentSummary[]
{
   const departments:DepartmentSummary[]=[]
   for( const e of list)
   {
    const found:DepartmentSummary|undefined=departments.find((g)=>g.department===e.department)
    if(found==undefined)
    {
        departments.push({department:e.department, headcount:1,payroll:e.salary ,names:[e.name]})
    }
    else
    {
        found.headcount=found.headcount+1,
        found.payroll=found.payroll+e.salary
        found.names.push(e.name)
    }
   }
   return departments;
}


// 2. Count ONLY active employees: pass summarize a list with the inactive
//    ones removed (summarize itself does not filter).
const activeEmployee =employees.filter((s)=>s.active===true)

summarize(activeEmployee)

// 3. Sort the summaries by payroll, largest first. Sort a COPY.
//    Example: Sales 4000, Support 6600, Engineering 6000
//    gives Support 6600, Engineering 6000, Sales 4000

const sortByPayroll=summarize(activeEmployee).sort((a,b)=>b.payroll-a.payroll)
// 4. Print one line per summary:
//    <department>: headcount <n>, payroll <sum>, average <payroll / headcount> (<names joined with ", ">)
//    Example: Support: headcount 2, payroll 6600, average 3300 (Ben, Eve)
// 5. Print: Largest payroll: <department>   (the first summary after sorting)
for(const e of sortByPayroll)
{
    console.log(e.department+": headcount:",e.headcount +"Payroll:" ,e.payroll +"average:"+ e.payroll/e.headcount +e.names.join(","))
}
console.log("LargestPayroll:",sortByPayroll[0].department)
// Expected output:
// Support: headcount 2, payroll 6600, average 3300 (Ben, Eve)
// Engineering: headcount 1, payroll 6000, average 6000 (Dan)
// Sales: headcount 1, payroll 4000, average 4000 (Ana)
// Largest payroll: Support

// Check yourself:
// [ ] Output matches exactly.
// [ ] Sales shows payroll 4000, not 8500 (Cara is not active).
// [ ] tsc shows no errors.
// [ ] Set Cara's active to true: Sales becomes
//     "headcount 2, payroll 8500, average 4250 (Ana, Cara)" and is now the
//     first line of the report, above Support. Change it back.

// ---- CHALLENGE 1: Badges ----
type Badge = { text: string; highEarner: boolean };
function toBadges(list: Employee[]): Badge[]
{
   return list.map((m)=>({
    text: m.name +" - "+m.department,
    highEarner:m.salary>=4500
   }))
}
for(const b of toBadges(employees))
{
    console.log(b.text)
     console.log(b.highEarner)
}
// Write toBadges(list: Employee[]): Badge[].
//   text = "<name> - <department>"
//   highEarner = true when the salary is 4500 or more
// Call it with ALL five employees. Print "<text> <highEarner>" for each.
// Expected (after "Largest payroll: Support"):
// Ana - Sales false
// Ben - Support false
// Cara - Sales true
// Dan - Engineering true
// Eve - Support false

// ---- CHALLENGE 2: Raise ----
// Make a new array "raised" where every employee has a salary 200 higher,
// using the object spread. The original employees must NOT change.
// Print "<name>: <old salary> -> <new salary>" for each employee.
// Expected (after the Challenge 1 lines):
const salaryIncrement:Employee[] =employees.map((m)=>({...m,salary:m.salary+200}))
// Ana: 4000 -> 4200
// Ben: 3200 -> 3400
// Cara: 4500 -> 4700
// Dan: 6000 -> 6200
// Eve: 3400 -> 3600
for(let i=0;i<employees.length;i++)
{
    console.log(employees[i].name+":"+employees[i].salary+"--->"+salaryIncrement[i].salary)
}
// ---- OPTIONAL STRETCH: CHALLENGE 3: Cities by country ----
// type Visit = { country: string; city: string }
// type CountryList = { country: string; cities: string[] }
// Group these visits into a CountryList[]:
//   Norway/Oslo, France/Paris, Norway/Bergen, France/Lyon, Spain/Madrid, Norway/Tromso
// Print one line per country: "<country>: <cities joined with ", ">",
// in the order the countries first appear.
// Expected (after the Challenge 2 lines):
// Norway: Oslo, Bergen, Tromso
// France: Paris, Lyon
// Spain: Madrid

// ---- OPTIONAL STRETCH: CHALLENGE 4: Sales reps ----
// type Sale = { rep: string; region: string; amount: number; refunded: boolean }
// type RepTotal = { rep: string; total: number; count: number }
// Data (rep, region, amount, refunded):
//   Ana North 100 no, Ben South 250 no, Ana North 300 yes,
//   Cara North 80 no, Ben South 50 no, Ana North 120 no
// Ignore refunded sales. Build a RepTotal[] with each rep's total amount and
// number of sales. Sort by total, largest first.
// Print "<rep>: <total> from <count> sale(s)" for each, then "Top rep: <rep>".
// Expected (after the Challenge 3 lines):
// Ben: 300 from 2 sale(s)
// Ana: 220 from 2 sale(s)
// Cara: 80 from 1 sale(s)
// Top rep: Ben
