// Day 35 Exercises: Employee Report Builder, part 1
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day35-exercises.ts

// ============================================================
// MAIN PROJECT: Employee Report Builder, part 1
// ============================================================
// Goal: describe and summarize employees using typed objects.
//
// General rules
// - Every parameter and return value must have a type.
// - Use these employees, created with makeEmployee:
//     Ana  (Engineering, 5000)
//     Ben  (Sales, 4000)
//     Cara (Engineering, 6000)
//     Dan  (Support, 3500)
//
// ------------------------------------------------------------
// PART 1: Define the type
// ------------------------------------------------------------
type Employee = { name: string; department: string; salary: number };

function makeEmployee(e: Employee) {
  return e.name + "(" + e.department + "," + e.salary + ")";
}

//
// ------------------------------------------------------------
// PART 2: Write four functions
// ------------------------------------------------------------
// 1. makeEmployee(name, department, salary)
//    - name:       text
//    - department: text
//    - salary:     number
//    - Returns an Employee.
//
function makeEmp(name: string, department: string, salary: number): Employee {
  return {
    name: name,
    department: department,
    salary: salary,
  };
}
// 2. describeEmployee(employee)
//    - employee: one Employee
//    - Returns text in this format: Ana (Engineering): $5000

function describeEmployee(e: Employee):string {
  return e.name + "(" + e.department + ")" + ":$" + e.salary;
}

function totalSalary(e: Employee[]):number{
  let total = 0;
  for (let i = 0; i < e.length; i++) {
    total = e[i].salary + total;
  }
  return total
}
function highestPaid(e:Employee[]):Employee
{
    let highestPaid=0
    let emp:Employee=e[0]
    for(let i=0 ;i<e.length;i++)
    {
      if(e[i].salary>highestPaid)
      {
         highestPaid=e[i].salary
         emp=e[i]
      }
    }
    return emp
}
// 3. totalSalary(employees)
//    - employees: an array of Employee
//    - Returns one number: the sum of all salaries.

// 4. highestPaid(employees)
//    - employees: an array of Employee
//    - Returns the ONE Employee (the whole object, not just the salary)
//      with the biggest salary.
//
// ------------------------------------------------------------
// PART 3: Build the team and print
// ------------------------------------------------------------
// Create the four employees with makeEmployee and put them in an array.
// Print one line per employee, then the total, then the top earner's name.
//
// TODO: Define everything, then print:
// Ana (Engineering): $5000
// Ben (Sales): $4000
// Cara (Engineering): $6000
// Dan (Support): $3500
// Total salary: 18500
// Highest paid: Cara

// ============================================================
// CHALLENGE 1: Product Label
// ============================================================
// Goal: A function with an object parameter.
//
type Product = { name: string; price: number };

function describeProduct(p: Product): string {
  return p.name + ":  $" + p.price;
}
let p: Product = { name: "Pen", price: 3 };
console.log(describeProduct(p));
let z: Product = { name: "Book", price: 12 };
console.log(describeProduct(z));
console.log(describeProduct({ name: "Lamp", price: 25 }));

//
// describeProduct(product)
//   - product: one Product
//   - Returns text in this format: Pen: $3
//
// Call it three times:
//   - with a Product variable for Pen (3)
//   - with a Product variable for Book (12)
//   - with an object written directly inside the call for Lamp (25)
//
// TODO: Define the type and function, then print:
// Pen: $3
// Book: $12
// Lamp: $25

// ============================================================
// CHALLENGE 2: Rectangles
// ============================================================
// Goal: Return a typed object, then use it.
//
type Rectangle = { width: number; height: number };

function makeRectangle(r: Rectangle) {
  return r.width + " " + r.height;
}
function area(r: Rectangle) {
  return r.width * r.height;
}
const r: Rectangle = { width: 4, height: 5 };
console.log(makeRectangle(r));
console.log(area(r));
console.log({ width: 3, height: 3 });
//
// makeRectangle(width, height)
//   - Returns a Rectangle.
// area(rectangle)
//   - Returns a number: width times height.
//
// Steps:
//   1. Make a 4 by 5 rectangle and keep it in a variable.
//   2. Print its width and height on ONE line, separated by a space.
//   3. Print its area.
//   4. Print the area of a 3 by 3 rectangle that is made inside the call.
//
// TODO: Define the type and functions, then print:
// 4 5
// Area: 20
// Area: 9

// ============================================================
// CHALLENGE 3: Shopping Totals (OPTIONAL STRETCH)
// ============================================================
// Goal: Functions that take an array of objects.
//
// Use the Product type from Challenge 1.
//
function totalPrice(p: Product[]): number {
  if (p.length > 0) {
    let total = p.reduce((acc, r) => acc + r.price, 0);
    return total;
  } else {
    return 0;
  }
}

function productNames(p: Product[]): string[] {
  let names: string[] = [];
  if (p.length > 0) {
    for (let i = 0; i < p.length; i++) {
      names.push(p[i].name);
    }
  }
  return names;
}
const pr: Product[] = [
  { name: "Pen", price: 3 },
  { name: "Book", price: 12 },
  { name: "Lamp", price: 25 },
];
console.log(totalPrice(pr));
console.log(productNames(pr));
// totalPrice(products)
//   - products: an array of Product
//   - Returns a number: the sum of all prices.
//   - For an empty list, the total is 0.
// productNames(products)
//   - products: an array of Product
//   - Returns an array of strings: the names, in the same order.
//
// Use this list: Pen 3, Book 12, Lamp 25.
// Also print the total of an empty list.
//
// TODO: Define the functions, then print:
// Total: 40
// Names: Pen, Book, Lamp
// Empty total: 0

// ============================================================
// CHALLENGE 4: Student Averages (OPTIONAL STRETCH)
// ============================================================
// Goal: A typed object that contains an array, plus older ideas.
//
type Student = { name: string; scores: number[] };
//
function makeStudent(s: Student) {
  return s;
}
function averageScore(s: Student) {
  if (s.scores.length > 0) {
    let total = s.scores.reduce((acc, s) => acc + s, 0);
    let count = s.scores.length;
    let avg = total / count;
    return avg;
  } else {
    return 0;
  }
}
function topStudent(s: Student[]) {
  let highestAvg = 0;
  const avgStud: number[] = [];
  for (let i = 0; i < s.length; i++) {
    avgStud.push(averageScore(s[i]));
  }
  for (let i = 0; i < avgStud.length; i++) {
    if (avgStud[i] > highestAvg) {
      highestAvg = avgStud[i];
    }
  }
  return highestAvg;
}
// makeStudent(name, scores)
//   - Returns a Student.
// averageScore(student)
//   - student: one Student
//   - Returns the average of the scores.
//   - Returns 0 when the student has no scores.
// topStudent(students)
//   - students: an array of Student
//   - Returns the ONE Student with the highest average.
//   - Must call averageScore to compare students.
//
// Use these students:
//   Ana  [90, 80, 100]
//   Ben  [55, 65, 60]
//   Cara []
//
// Print each name with the average, then the top student.
//
// TODO: Define everything, then print:
// Ana:
