# Day 64: From One Shape to Another 🔄 — Typed Objects, Part 3

**Time:** 20 minutes. Create `day64.ts` and code along. Run it with `npx tsx day64.ts`.

## What you are learning today, and why

**Concept:** many programs take a list of one shape and produce a list of another shape. You write both types in the function signature, copy objects with one property changed (`{ ...obj, key: value }`), group objects into summaries, and sort the result.

**Why it matters at work:** data from a database is rarely in the shape a screen or a report needs. Turning "a list of records" into "a list of summaries" is one of the most common jobs in real programs.

---

## The story

You run a movie club. You have a list of movies, and you want: a short label for each one, a version with longer runtimes, and a summary per genre sorted by total minutes. Here is the type used in all examples:

```ts
type Movie = {
  id: number;
  title: string;
  genre: string;
  minutes: number;
  released: boolean;
};
```

---

## A transformation has an input type and an output type

The function signature says both: it takes a `Movie[]` and gives back a `Label[]`. `map` builds the new list, one new object per movie.

```ts
type Movie = {
  id: number;
  title: string;
  genre: string;
  minutes: number;
  released: boolean;
};

type Label = {
  text: string;
  long: boolean;
};

function toLabels(list: Movie[]): Label[] {
  return list.map((m) => ({
    text: `${m.title} - ${m.genre}`,
    long: m.minutes >= 120,
  }));
}

const movies: Movie[] = [
  { id: 1, title: "Alien", genre: "horror", minutes: 117, released: true },
  { id: 4, title: "Heat", genre: "crime", minutes: 170, released: true },
];

for (const label of toLabels(movies)) {
  console.log(label.text, label.long);
}
// Alien - horror false
// Heat - crime true
```

**Watch out:** when an arrow function returns an object literal directly, wrap the object in parentheses: `(m) => ({ ... })`. Without them, the `{` is read as the start of a function body.

---

## The compiler checks the output shape

If the new object is missing a property of the output type, TypeScript tells you which one:

```ts
type Movie = {
  title: string;
  minutes: number;
};

type Label = {
  text: string;
  long: boolean;
};

function toLabels(list: Movie[]): Label[] {
  return list.map((m) => ({ text: m.title }));   // ERROR: long is missing
}
```

```
Type '{ text: string; }[]' is not assignable to type 'Label[]'.
  Property 'long' is missing in type '{ text: string; }' but required in type 'Label'.
```

The second line of the message names the missing property.

---

## Copy an object and change one property

The spread `...` (you used it for arrays) also works for objects. It copies every property into a **new** object. Properties written after it replace the copied ones.

```ts
type Movie = {
  id: number;
  title: string;
  genre: string;
  minutes: number;
  released: boolean;
};

const movies: Movie[] = [
  { id: 1, title: "Alien", genre: "horror", minutes: 117, released: true },
  { id: 2, title: "Up", genre: "family", minutes: 96, released: true },
];

const extended: Movie[] = movies.map((m) => ({ ...m, minutes: m.minutes + 10 }));

for (let i = 0; i < movies.length; i++) {
  console.log(`${movies[i].title}: ${movies[i].minutes} -> ${extended[i].minutes}`);
}
// Alien: 117 -> 127
// Up: 96 -> 106
```

`movies` is not changed. This is copying without changing the original, now for objects.

---

## Group objects into summaries

To group items, keep a list of groups. For each item: look for its group with `find`. If there is none, create it. If there is one, update it.

`find` returns the object, or `undefined` when nothing matches. The `if (found === undefined)` check tells TypeScript which case you are in.

```ts
type Movie = {
  id: number;
  title: string;
  genre: string;
  minutes: number;
  released: boolean;
};

type GenreSummary = {
  genre: string;
  count: number;
  minutes: number;
  titles: string[];
};

const movies: Movie[] = [
  { id: 1, title: "Alien", genre: "horror", minutes: 117, released: true },
  { id: 2, title: "Up", genre: "family", minutes: 96, released: true },
  { id: 3, title: "Coco", genre: "family", minutes: 105, released: true },
  { id: 4, title: "Heat", genre: "crime", minutes: 170, released: true },
];

function summarize(list: Movie[]): GenreSummary[] {
  const groups: GenreSummary[] = [];
  for (const movie of list) {
    const found: GenreSummary | undefined = groups.find((g) => g.genre === movie.genre);
    if (found === undefined) {
      groups.push({ genre: movie.genre, count: 1, minutes: movie.minutes, titles: [movie.title] });
    } else {
      found.count += 1;
      found.minutes += movie.minutes;
      found.titles.push(movie.title);
    }
  }
  return groups;
}

console.log(summarize(movies));
// [
//   { genre: 'horror', count: 1, minutes: 117, titles: [ 'Alien' ] },
//   { genre: 'family', count: 2, minutes: 201, titles: [ 'Up', 'Coco' ] },
//   { genre: 'crime', count: 1, minutes: 170, titles: [ 'Heat' ] }
// ]
```

Read the loop like a story: *"Is there already a group for this genre? No: start one. Yes: add this movie to it."*

The groups appear in the order the genres first appear in the list. Objects are shared, not copied, so changing `found.count` changes the object stored in `groups`.

---

## Sort the result: sort a copy

`sort` changes the array it is called on. To keep the original order, sort a **copy** made with `[...list]`. The function you give `sort` compares two items: `b - a` sorts from the largest to the smallest.

```ts
type GenreSummary = {
  genre: string;
  count: number;
  minutes: number;
};

const summaries: GenreSummary[] = [
  { genre: "horror", count: 1, minutes: 117 },
  { genre: "family", count: 2, minutes: 201 },
  { genre: "crime", count: 1, minutes: 170 },
];

const sorted: GenreSummary[] = [...summaries].sort((a, b) => b.minutes - a.minutes);

for (const s of sorted) {
  console.log(`${s.genre}: ${s.count} movie(s), ${s.minutes} min, average ${s.minutes / s.count}`);
}
console.log(`Longest genre: ${sorted[0].genre}`);
console.log(summaries[0].genre);   // horror (the original order is untouched)
// family: 2 movie(s), 201 min, average 100.5
// crime: 1 movie(s), 170 min, average 170
// horror: 1 movie(s), 117 min, average 117
// Longest genre: family
// horror
```

---

## Build it as a pipeline

Break a big transformation into small steps, each with its own type:

1. **filter** the items you want (`Movie[]`)
2. **group** them into summaries (`GenreSummary[]`)
3. **sort** the summaries
4. **print**

Each step is easy to check on its own. Print after each step while you build.

```ts
type Movie = {
  id: number;
  title: string;
  genre: string;
  minutes: number;
  released: boolean;
};

type GenreSummary = {
  genre: string;
  count: number;
  minutes: number;
  titles: string[];
};

function summarize(list: Movie[]): GenreSummary[] {
  const groups: GenreSummary[] = [];
  for (const movie of list) {
    const found: GenreSummary | undefined = groups.find((g) => g.genre === movie.genre);
    if (found === undefined) {
      groups.push({ genre: movie.genre, count: 1, minutes: movie.minutes, titles: [movie.title] });
    } else {
      found.count += 1;
      found.minutes += movie.minutes;
      found.titles.push(movie.title);
    }
  }
  return groups;
}

const movies: Movie[] = [
  { id: 1, title: "Alien", genre: "horror", minutes: 117, released: true },
  { id: 2, title: "Up", genre: "family", minutes: 96, released: true },
  { id: 3, title: "Coco", genre: "family", minutes: 105, released: true },
  { id: 4, title: "Heat", genre: "crime", minutes: 170, released: true },
  { id: 5, title: "Scream 9", genre: "horror", minutes: 100, released: false },
];

const released = movies.filter((m) => m.released);                              // step 1
const summaries = summarize(released);                                         // step 2
const sorted = [...summaries].sort((a, b) => b.minutes - a.minutes);           // step 3

for (const s of sorted) {                                                      // step 4
  console.log(`${s.genre}: ${s.count} movie(s), ${s.minutes} min (${s.titles.join(", ")})`);
}
// family: 2 movie(s), 201 min (Up, Coco)
// crime: 1 movie(s), 170 min (Heat)
// horror: 1 movie(s), 117 min (Alien)
```

"Scream 9" is not released, so it was filtered out in step 1 and never reaches the summary.

---

## Your turn 🎯

Open `exercises.md`. Same ideas with employees and departments. Build `summarize` first, then filter, then sort. Print after each step.

**Remember:** a transformation has an input type and an output type, and you write both. Return an object from an arrow function with `({ ... })`. Group with `find`. Sort a copy.
