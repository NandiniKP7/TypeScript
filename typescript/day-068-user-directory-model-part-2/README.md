# Day 68: Contracts Build on Contracts 🧱 — Interfaces, Part 2

**Time:** 20 minutes. Create `day68.ts` and code along. Run it with `npx tsx day68.ts`.

## What you are learning today, and why

**Concept:** an interface can contain other interfaces and arrays, and `extends` builds a bigger interface from a smaller one without copying properties. An extended object can be used wherever its base is expected, never the other way round.

**Why it matters at work:** real data is nested (a person has an address, a company has a list of people), and many things are a special version of something else (an admin is a user). `extends` keeps one definition of the shared part, so a fix in one place fixes all of them.

---

## The story

You run a school. Every person has a name, a home address and some hobbies. Teachers are people too, but they also teach a subject. The head teacher is a teacher who also runs a number of staff.

---

## An interface can use another interface

A property can have another interface as its type, or an array.

```ts
interface Address {
  city: string;
  country: string;
}

interface Person {
  name: string;
  home: Address;
  hobbies: string[];
}

const ana: Person = {
  name: "Ana",
  home: { city: "Oslo", country: "Norway" },
  hobbies: ["chess", "running"],
};

console.log(ana.home.city);          // Oslo
console.log(ana.hobbies.length);     // 2
```

`ana.home.city` reads from the outside in: person, then home, then city.

---

## Empty lists and joining

`join` turns a list into text. An empty list gives an empty string, so a function can choose another text when the list is empty.

```ts
function showHobbies(hobbies: string[]): string {
  if (hobbies.length === 0) {
    return "[no hobbies]";
  }
  return `[${hobbies.join(", ")}]`;
}

console.log(showHobbies(["chess", "running"]));   // [chess, running]
console.log(showHobbies([]));                     // [no hobbies]
```

---

## `extends`: a bigger interface from a smaller one

A teacher is a person plus a subject. Instead of copying the properties, write `extends`.

```ts
interface Address {
  city: string;
  country: string;
}

interface Person {
  name: string;
  home: Address;
  hobbies: string[];
}

interface Teacher extends Person {
  subject: string;
}

const bo: Teacher = {
  name: "Bo",
  home: { city: "Lyon", country: "France" },
  hobbies: [],
  subject: "Maths",
};

console.log(bo.name, bo.subject);   // Bo Maths
```

`Teacher extends Person` means a `Teacher` has everything a `Person` has, plus `subject`. A teacher object needs all four properties.

---

## A teacher can go where a person is expected, not the reverse

A teacher **is a** person, so a function that asks for a `Person` accepts a `Teacher`.

```ts
interface Person {
  name: string;
  hobbies: string[];
}

interface Teacher extends Person {
  subject: string;
}

function greet(person: Person): string {
  return `Hello ${person.name}`;
}

const bo: Teacher = { name: "Bo", hobbies: [], subject: "Maths" };
console.log(greet(bo));   // Hello Bo
```

The other way fails, because a plain person has no subject:

```ts
interface Person {
  name: string;
  hobbies: string[];
}

interface Teacher extends Person {
  subject: string;
}

const ana: Person = { name: "Ana", hobbies: [] };
const t: Teacher = ana;       // ERROR: ana has no subject
console.log(ana.subject);     // ERROR: Person has no subject
```

```
Property 'subject' is missing in type 'Person' but required in type 'Teacher'.
Property 'subject' does not exist on type 'Person'.
```

---

## Extending twice, or extending several

An interface that extends another can itself be extended. The new one has everything from the whole chain.

```ts
interface Person {
  name: string;
  hobbies: string[];
}

interface Teacher extends Person {
  subject: string;
}

interface HeadTeacher extends Teacher {
  staffCount: number;
}

const head: HeadTeacher = {
  name: "Cy",
  hobbies: ["golf"],
  subject: "History",
  staffCount: 12,
};

console.log(`${head.name} teaches ${head.subject} and leads ${head.staffCount}`);
// Cy teaches History and leads 12
```

`HeadTeacher` has four properties: two from `Person`, one from `Teacher`, one of its own. Because it is a `Teacher`, a function written for `Teacher` (or `Person`) accepts it.

You can also extend several interfaces with commas: `interface X extends A, B { ... }`. If both define the same name with different types, the compiler refuses:

```ts
interface A {
  id: number;
}

interface B {
  id: string;
}

interface C extends A, B {    // ERROR: id is a number in A and a string in B
  x: number;
}
```

```
Interface 'C' cannot simultaneously extend types 'A' and 'B'.
  Named property 'id' of types 'A' and 'B' are not identical.
```

---

## Lists of people, counting and totals

A function for the base type works on a mixed list, because every teacher is a person.

```ts
interface Person {
  name: string;
  age: number;
  hobbies: string[];
}

interface Teacher extends Person {
  subject: string;
}

const everyone: Person[] = [
  { name: "Ana", age: 10, hobbies: ["chess", "running"] },
  { name: "Ben", age: 11, hobbies: [] },
  { name: "Cara", age: 10, hobbies: ["chess"] },
];

const bo: Teacher = { name: "Bo", age: 40, hobbies: ["golf"], subject: "Maths" };
everyone.push(bo);

console.log(`People: ${everyone.length}`);   // People: 4

let totalHobbies = 0;
for (const person of everyone) {
  totalHobbies += person.hobbies.length;
}
console.log(`Hobbies in total: ${totalHobbies}`);   // Hobbies in total: 4

const chessPlayers = everyone
  .filter((p) => p.hobbies.includes("chess"))
  .map((p) => p.name);
console.log(`Chess: ${chessPlayers.join(", ")}`);   // Chess: Ana, Cara
```

`includes` answers "is this value in the list?" with true or false. `filter` keeps the matching people, `map` keeps just their names.

---

## Group names by a value (a dictionary of lists)

Sometimes you want "for each city, the list of names". Use a dictionary whose values are lists. Before adding to a city's list, make sure the list exists.

```ts
interface Person {
  name: string;
  city: string;
}

function namesByCity(list: Person[]): { [city: string]: string[] } {
  const result: { [city: string]: string[] } = {};
  for (const person of list) {
    if (result[person.city] === undefined) {
      result[person.city] = [];
    }
    result[person.city].push(person.name);
  }
  return result;
}

const people: Person[] = [
  { name: "Ana", city: "Oslo" },
  { name: "Ben", city: "Lyon" },
  { name: "Cara", city: "Oslo" },
];

const grouped = namesByCity(people);
for (const city of Object.keys(grouped)) {
  console.log(`${city}: ${grouped[city].join(", ")}`);
}
// Oslo: Ana, Cara
// Lyon: Ben
```

---

## A function on a nested interface

A manager owns a list of staff. A function walks both: the manager first, then each staff member.

```ts
interface Staff {
  readonly id: number;
  name: string;
  pay: number;
}

interface Manager extends Staff {
  reports: Staff[];
}

function teamCost(m: Manager): number {
  let sum = m.pay;
  for (const r of m.reports) {
    sum += r.pay;
  }
  return sum;
}

const boss: Manager = {
  id: 1,
  name: "Zed",
  pay: 100,
  reports: [
    { id: 2, name: "Kim", pay: 50 },
    { id: 3, name: "Lee", pay: 40 },
  ],
};

console.log(`${boss.name}: ${boss.reports.length} report(s), cost ${teamCost(boss)}`);
// Zed: 2 report(s), cost 190
```

---

## Your turn 🎯

Open `exercises.md`. Same ideas with a user directory: users with an address and tags, admins that extend users, and a company with managers.

**Remember:** a property can be another interface or a list of them. `extends` adds to an existing interface. An extended object fits where its base is expected, never the reverse. Use `extends` for "is a" (an admin is a user); use a property for "has a" (a user has an address).
