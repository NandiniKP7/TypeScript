# Day 63 Cheatsheet: Typed Objects, Part 2

**In one sentence:** a type can use other types and lists, and TypeScript checks every level and every item.
**Use it when:** a record contains another record (a book has an author) or a list (tags, skills).

## Syntax
| I want to... | Write | Result |
|---|---|---|
| a type inside a type | `type Book = { title: string; author: Author; };` | nested shape |
| a list inside a type | `tags: string[];` | list of text |
| read a nested value | `book.author.country` | a `string` |
| keep by a nested value | `books.filter((b) => b.author.country === "UK")` | a new `Book[]` |
| take one property of each | `books.map((b) => b.title)` | `string[]` |
| list to text | `book.tags.join(", ")` | `scifi, classic` |
| count a list inside | `total += book.tags.length;` | running total |
| average | `total / books.length` | a number |

## Pattern (copy and change)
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
];

const british = books.filter((b) => b.author.country === "UK");
console.log(british.map((b) => b.title).join(", "));   // Emma
```

## Common mistakes
| Mistake or error text | Why | Fix |
|---|---|---|
| `Property 'author' is missing in type '...' but required in type 'Book'` | a property is missing | add it |
| `Property 'country' is missing in type '{ name: string; }' but required in type 'Author'` | missing one level down | complete the nested object |
| `Type 'number' is not assignable to type 'string'` | wrong type of value | give the type the property says |
| `Object literal may only specify known properties, but 'autor' does not exist ... Did you mean to write 'author'?` | a typo in the name | use the suggested name |
| `Argument of type 'string' is not assignable to parameter of type 'Book'` | wrong argument | pass a whole `Book` |

## Remember
- Define the small type first, then use it inside the bigger one.
- Read the quoted property name in the error first.
- Fix the data or the type so they agree. Do not hide the problem.
