// Day 36 Exercises: Employee Report Builder, part 2
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day36-exercises.ts

// ============================================================
// MAIN PROJECT: Employee Report Builder, part 2
// ============================================================
// Goal: turn a list of employees into department summaries and a report.
//
// General rules
// - Every parameter and return value must have a type.
// - All functions return NEW values. The input arrays are never changed.
// - Use these employees:
//     Ana  (Engineering, 5000)
//     Ben  (Sales, 4000)
//     Cara (Engineering, 6000)
//     Dan  (Support, 3500)
//     Eve  (Sales, 4500)
// - Use these departments, in this order:
//     ["Engineering", "Sales", "Support", "Legal"]
//
// ------------------------------------------------------------
// PART 1: Define the types
// ------------------------------------------------------------
type Employee = { name: string; department: string; salary: number };

type DepartmentSummary = {
  department: string;
  headcount: number;
  totalSalary: number;
  averageSalary: number;
};
//
// ------------------------------------------------------------
// PART 2: Write six functions
// ------------------------------------------------------------
// 1. employeesIn(employees, department)
//    - employees:  an array of Employee
//    - department: text
//    - Returns an array of Employee: only those in that department.
//    - If nobody matches, returns an empty array.

function employeesIn(emp: Employee[], department: string): Employee[] {
  let result: Employee[] = [];
  for (const e of emp) {
    if (e.department === department) {
      result.push(e);
    } else {
      result;
    }
  }
  return result;
}

// 2. summarize(employees, department)
//    - Returns ONE DepartmentSummary for that department.
//    - Must call employeesIn.
//    - averageSalary is totalSalary divided by headcount.
//    - For an empty department, averageSalary is 0.

function summarize(emp: Employee[], department: string): DepartmentSummary {
  let eDepartment:string;
  let eHeadcount:number;
  let eTotalSalary:number;
  let eAverageSalary:number;

  let result = employeesIn(emp, department);
  if (result.length > 0) {
    eDepartment = result[0].department;
    eHeadcount = result.length;
    eTotalSalary = result.reduce((acc, r) => acc + r.salary, 0);
    eAverageSalary = eTotalSalary / eHeadcount;
  } else {
    eDepartment = department;
    eHeadcount = 0;
    eTotalSalary = 0;
    eAverageSalary = 0;
  }
  return {
    department: eDepartment,
    headcount: eHeadcount,
    totalSalary: eTotalSalary,
    averageSalary: eAverageSalary,
  };
}

// 3. summarizeAll(employees, departments)
//    - employees:   an array of Employee
//    - departments: an array of text (string[])
//    - Returns an array of DepartmentSummary, one per department,
//      in the same order as departments.
//
function summarizeAll(emp:Employee[],dept:string[]):DepartmentSummary[]
{
    const result:DepartmentSummary[]=[]
    for(const d of dept)
    {
      result.push(summarize(emp,d))
    }
    return result
}


// 4. summaryLine(summary)
//    - summary: one DepartmentSummary
//    - Returns text in this format:
//      Sales | headcount 2 | total 8500 | average 4250

function summaryLine(summary:DepartmentSummary):string
{
     return summary.department +" | headcount" +summary.headcount +"| total"+summary.totalSalary +"| average"+ summary.averageSalary
}
//
// 5. largestDepartment(summaries)
//    - summaries: an array of DepartmentSummary
//    - Returns the ONE DepartmentSummary (the whole object) with the
//      biggest headcount.
//    - If two departments tie, the FIRST one in the list wins.
//
function largestDepartment(summaries: DepartmentSummary[]):DepartmentSummary
{

   let highest=summaries[0]

   for(let i=0;i<summaries.length;i++)
   {
      if(summaries[i].headcount>highest.headcount)
      {
        highest=summaries[i]
      }
   }
   return highest

}
// 6. buildReport(employees, departments)
//    - Returns an array of text (string[]), one item per report line,
//      in the order shown below.
//    - Should reuse the functions above.
//
function buildReport(emp:Employee[],dept:string[]):string[]
{
   let result =summarizeAll(emp, dept)
   let total=result.reduce((acc,r)=>acc+r.totalSalary,0)
   let finalResult :string[]=["=== Salary Report ==="]
   for( const r of result)
   {
     finalResult.push(summaryLine(r))
   }
   finalResult.push("TotalSalary:" +total)
   let l=largestDepartment(result)
   finalResult.push(l.department)
   return finalResult
}
// ------------------------------------------------------------
// PART 3: Print the report
// ------------------------------------------------------------
// Print every line returned by buildReport, one per line.
//
// Report layout:
//   Line 1:            the title
//   One line per dept: made with summaryLine
//   Then:              the company total (sum of ALL salaries)
//   Last:              the name of the largest department
//
// TODO: Define everything, then print:
// === Salary Report ===
// Engineering | headcount 2 | total 11000 | average 5500
// Sales | headcount 2 | total 8500 | average 4250
// Support | headcount 1 | total 3500 | average 3500
// Legal | headcount 0 | total 0 | average 0
// Company total: 23000
// Largest department: Engineering

// ============================================================
// CHALLENGE 1: Filter by Category
// ============================================================
// Goal: Return a typed array.
//
type Product = { name: string; price: number; category: string };
//
function productsIn(products: Product[], cat: string): Product[] {
  const result: Product[] = [];
  for (const prod of products) {
    if (prod.category === cat) {
      result.push(prod);
    }
  }
  return result;
}
const p: Product[] = [
  { name: "Pen", price: 3, category: "office" },
  { name: "Lamp", price: 25, category: "home" },
  { name: "Stapler", price: 9, category: "office" },
];
console.log(productsIn(p, "office").length);
onePerLine();
function onePerLine() {
  let result = productsIn(p, "office");
  for (let i = 0; i < result.length; i++) {
    console.log(result[i].name);
  }
}
console.log(productsIn(p, "toys").length);
// productsIn(products, category)
//   - Returns an array of Product: only those in that category.
//
// Use these products:
//   Pen     (3,  office)
//   Lamp    (25, home)
//   Stapler (9,  office)
//
// Print:
//   1. how many products are in "office"
//   2. the names of those products, one per line
//   3. how many products are in "toys"
//
// TODO: Define the type and function, then print:
// 2
// Pen
// Stapler
// 0

// ============================================================
// CHALLENGE 2: Price Summary
// ============================================================
// Goal: Array in, summary object out.
//
type PriceSummary = { count: number; total: number; highest: number };
//
function summarizePrices(prod: Product[]): PriceSummary {
  let biggestPrice;
  let pcount;
  let ptotal;
  if (prod.length > 0) {
    pcount = prod.length;
    ptotal = prod.reduce((acc, r) => acc + r.price, 0);

    biggestPrice = prod[0].price;
    for (let i = 0; i < prod.length; i++) {
      if (prod[i].price > biggestPrice) {
        biggestPrice = prod[i].price;
      }
    }
  } else {
    pcount = 0;
    ptotal = 0;
    biggestPrice = 0;
  }
  return {
    count: pcount,
    total: ptotal,
    highest: biggestPrice,
  };
}
console.log(summarizePrices(p));
//   - products: an array of Product (same three products as Challenge 1)
//   - Returns ONE PriceSummary:
//       count:   how many products
//       total:   sum of all prices
//       highest: the biggest price
//   - For an empty list, all three numbers are 0.
//
// Print each property of the summary on its own line, with the labels
// shown below. Then summarize an empty list and print its three
// numbers on ONE line, separated by spaces.
//
// TODO: Define the type and function, then print:
// Count: 3
// Total: 37
// Highest: 25
// 0 0 0

// ============================================================
// CHALLENGE 3: Chain Two Functions (OPTIONAL STRETCH)
// ============================================================
// Goal: Use one function's output as another's input.
//
// type Product = { name: string; price: number }
//
// cheaperThan(products, limit)
//   - Returns an array of Product with price BELOW limit.
// toNames(products)
//   - Returns an array of text: the names, in the same order.
//
// Use these products:
//   Pen 3, Lamp 25, Stapler 9, Desk 120
//
// Print:
//   1. the names of products under 10
//   2. the names of products under 100
//   3. the NUMBER of names for products under 1
//
// TODO: Define everything, then print:
// Pen, Stapler
// Pen, Lamp, Stapler
// 0

// ============================================================
// CHALLENGE 4: Grade Report (OPTIONAL STRETCH)
// ============================================================
// Goal: A full small report with typed functions.
//
// type Student = { name: string; grade: number; scores: number[] }
// type GradeSummary = { grade: number; students: number; average: number }
//
// studentsInGrade(students, grade)
//   - Returns an array of Student in that grade.
// summarizeGrade(students, grade)
//   - Returns ONE GradeSummary.
//   - Must call studentsInGrade.
//   - average is over ALL scores of ALL students in that grade
//     (not an average of averages).
//   - average is 0 if there are no scores.
//   - Use a loop inside a loop.
// summarizeGrades(students, grades)
//   - grades: an array of numbers
//   - Returns an array of GradeSummary, one per grade, in order.
// gradeLine(summary)
//   - Returns text in this format:
//     Grade 5 | students 2 | average 85
//
// Use these students:
//   Ana  (grade 5, [90, 80])
//   Ben  (grade 6, [70, 60, 80])
//   Cara (grade 5, [100, 70])
//
// Summarize grades [5, 6, 7] and print one line per grade.
//
// TODO: Define everything, then print:
// Grade 5 | students 2 | average 85
// Grade 6 | students 1 | average 70
// Grade 7 | students 0 | average 0
