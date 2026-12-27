# Day 63: Shapes Inside Shapes 🗂️ — Typed Objects, Part 2

**Time:** 20 minutes. Create `day63.ts` and code along. Run it with `npx tsx day63.ts`.

## What you are learning today, and why

**Concept:** a type can use other types. A property can hold another named shape (`author: Author`) or a list (`tags: string[]`), and TypeScript checks every level. You also learn to read the three common errors: a property is missing, has the wrong type, or has the wrong name.

**Why it matters at work:** real records are layered (a loan has a borrower, a borrower has an address). If your types match the layers, the compiler checks the whole record. When something is wrong, the error tells you exactly which property and which level.

---

## The story

You run a small library. Every book has a title, an author (who has a name and a country) and a list of tags. You describe each layer as its own type, and the bigger type uses the smaller one.

---

## A type that uses another type

Define the small type first (`Author`), then use it inside the bigger one (`Book`). The compiler accepts either order, but small-first reads top to bottom.

```ts
type Author = {
  name: string;
  country: string;
};

type Book = {
  title: string;
  author: Author;
  tags: string[];
};

const dune: Book = {
  title: "Dune",
  author: { name: "Herbert", country: "USA" },
  tags: ["scifi", "classic"],
};

console.log(dune.author.country);   // USA
console.log(dune.tags.length);      // 2
```

Read it piece by piece:
- `author: Author` means the `author` property must be an object shaped like `Author`.
- `tags: string[]` means `tags` must be a list of text.

---

## Functions and lists with nested types

TypeScript knows `book.author` is an `Author`, so `book.author.country` is a `string`.

**Input:** a `Book`. **Output:** a `string`.

```ts
type Author = {
  name: string;
  country: string;
};

type Book = {
  title: string;
  author: Author;
  tags: string[];
};

function card(book: Book): string {
  return `${book.title} by ${book.author.name} (${book.author.country}) | tags: ${book.tags.join(", ")}`;
}

const books: Book[] = [
  { title: "Dune", author: { name: "Herbert", country: "USA" }, tags: ["scifi", "classic"] },
  { title: "Emma", author: { name: "Austen", country: "UK" }, tags: ["romance"] },
  { title: "Kim", author: { name: "Kipling", country: "UK" }, tags: ["adventure", "classic", "india"] },
];

for (const book of books) {
  console.log(card(book));
}
// Dune by Herbert (USA) | tags: scifi, classic
// Emma by Austen (UK) | tags: romance
// Kim by Kipling (UK) | tags: adventure, classic, india
```

`book.tags.join(", ")` glues the list into one text.

---

## Filter on a nested property, then make text

Pick the objects whose nested property matches, then collect one property of each:

```ts
type Author = {
  name: string;
  country: string;
};

type Book = {
  title: string;
  author: Author;
  tags: string[];
};

const books: Book[] = [
  { title: "Dune", author: { name: "Herbert", country: "USA" }, tags: ["scifi", "classic"] },
  { title: "Emma", author: { name: "Austen", country: "UK" }, tags: ["romance"] },
  { title: "Kim", author: { name: "Kipling", country: "UK" }, tags: ["adventure", "classic", "india"] },
];

const british = books.filter((b) => b.author.country === "UK");
console.log(`British books: ${british.length}`);   // British books: 2
console.log(`Titles: ${british.map((b) => b.title).join(", ")}`);   // Titles: Emma, Kim
```

Read it left to right: **keep** the books by UK authors, then **take** only the titles, then **glue** them into one text.

---

## Count and average a list inside each object

Add the length of each object's list to a running total that starts at 0:

```ts
type Book = {
  title: string;
  tags: string[];
};

const books: Book[] = [
  { title: "Dune", tags: ["scifi", "classic"] },
  { title: "Emma", tags: ["romance"] },
  { title: "Kim", tags: ["adventure", "classic", "india"] },
];

let totalTags = 0;
for (const book of books) {
  totalTags += book.tags.length;
}
console.log(`Total tags: ${totalTags}`);                          // Total tags: 6
console.log(`Average tags: ${totalTags / books.length}`);         // Average tags: 2
```

An average is a sum divided by how many.

---

## Find the biggest, using a function to compare

When the thing you compare is worked out by a function, call the function for both. Keep the whole best-so-far object:

```ts
type Details = {
  pages: number;
  words: number;
};

type Book = {
  title: string;
  details: Details;
};

function readingMinutes(book: Book): number {
  return book.details.pages * 2;
}

const books: Book[] = [
  { title: "Dune", details: { pages: 400, words: 180000 } },
  { title: "Emma", details: { pages: 300, words: 160000 } },
  { title: "Kim", details: { pages: 450, words: 150000 } },
];

let longest: Book = books[0];
for (const book of books) {
  console.log(`${book.title}: ${readingMinutes(book)}`);
  if (readingMinutes(book) > readingMinutes(longest)) {
    longest = book;
  }
}
console.log(`Longest: ${longest.title}`);
// Dune: 800
// Emma: 600
// Kim: 900
// Longest: Kim
```

---

## Three layers: a list inside an object, with an owner

A function can total a list that lives inside an object. Then you can pick objects by a nested property and add up their totals.

```ts
type Song = {
  title: string;
  minutes: number;
};

type Owner = {
  name: string;
  city: string;
};

type Playlist = {
  id: number;
  owner: Owner;
  songs: Song[];
};

function playlistMinutes(p: Playlist): number {
  let total = 0;
  for (const song of p.songs) {
    total += song.minutes;
  }
  return total;
}

const playlists: Playlist[] = [
  { id: 1, owner: { name: "Ana", city: "Oslo" }, songs: [{ title: "A", minutes: 3 }, { title: "B", minutes: 4 }] },
  { id: 2, owner: { name: "Ben", city: "Bergen" }, songs: [{ title: "C", minutes: 10 }] },
  { id: 3, owner: { name: "Cara", city: "Oslo" }, songs: [{ title: "D", minutes: 5 }, { title: "E", minutes: 2 }, { title: "F", minutes: 1 }] },
];

for (const p of playlists) {
  console.log(`Playlist ${p.id} of ${p.owner.name}: ${playlistMinutes(p)}`);
}

let osloTotal = 0;
for (const p of playlists.filter((x) => x.owner.city === "Oslo")) {
  osloTotal += playlistMinutes(p);
}
console.log(`Oslo total: ${osloTotal}`);
// Playlist 1 of Ana: 7
// Playlist 2 of Ben: 10
// Playlist 3 of Cara: 8
// Oslo total: 15
```

---

## Reading the errors: a property is missing, wrong, or misnamed

TypeScript checks **every level** of nesting and **every item** of a list. Here are the common mistakes with the real messages.

```ts
type Author = {
  name: string;
  country: string;
};

type Book = {
  title: string;
  author: Author;
  tags: string[];
};

function countryOf(book: Book): string {
  return book.author.country;
}

const a: Book = { title: "Dune", tags: [] };                                              // ERROR: missing author
const b: Book = { title: "Dune", author: { name: "Herbert" }, tags: [] };                // ERROR: missing country, one level down
const c: Book = { title: "Dune", author: { name: "Herbert", country: 1 }, tags: [] };    // ERROR: country has the wrong type
const d: Book = { title: "Dune", autor: { name: "Herbert", country: "US" }, tags: [] };  // ERROR: a typo in the property name
countryOf({ title: "Dune" });                                                             // ERROR: not a whole Book
countryOf("Dune");                                                                        // ERROR: not even an object
const e: Book = { title: "Dune", author: { name: "Herbert", country: "US" }, tags: [1, 2] };   // ERROR: tags must be text
```

The compiler says (one message per line above, in order):

```
Property 'author' is missing in type '{ title: string; tags: never[]; }' but required in type 'Book'.
Property 'country' is missing in type '{ name: string; }' but required in type 'Author'.
Type 'number' is not assignable to type 'string'.
Object literal may only specify known properties, but 'autor' does not exist in type 'Book'. Did you mean to write 'author'?
Type '{ title: string; }' is missing the following properties from type 'Book': author, tags
Argument of type 'string' is not assignable to parameter of type 'Book'.
Type 'number' is not assignable to type 'string'.   (once for each number, so twice here)
```

How to read an error:
1. The line number tells you where.
2. The **quoted property name** tells you what is missing, extra or wrong.
3. The last part says what the type **should** be.

Fix the data or the type so they agree. Do not hide the problem with a different type.

---

## Your turn 🎯

Open `exercises.md`. Same ideas with employees (a `Contact` inside an `Employee`, and a list of skills). Define the small type first, run after every requirement.

**Remember:** a type can use other types and lists. The compiler checks every level, and the quoted property name in an error tells you exactly what to fix.
