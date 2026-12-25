# Day 61: Objects Inside Objects 🪆 — Objects, Part 2

**Time:** 20 minutes. Create `day61.ts` and code along. Run it with `npx tsx day61.ts`.

## What you are learning today, and why

**Concept:** real data has layers: an object holds another object, or a list of objects. You read it with a chain of dots and `[index]`, pick objects with a `true/false` property, find the biggest one, and use a loop inside a loop.

**Why it matters at work:** an order has a customer object and a list of items. A loan record has a borrower and a list of documents. Nearly every real record is layered like this.

---

## The story

You work at a train station. Every train has a route (an object), a `delayed` flag, and a list of wagons (an array of objects). Your boss asks: *which trains are late? how many seats are free? which train has the most?*

Here is the data. Every example below repeats the part it needs.

```ts
const trains = [
  {
    id: 101,
    route: { from: "Oslo", to: "Bergen" },
    delayed: false,
    wagons: [
      { seats: 60, free: 12 },
      { seats: 80, free: 30 },
    ],
  },
  {
    id: 102,
    route: { from: "Bergen", to: "Oslo" },
    delayed: true,
    wagons: [{ seats: 50, free: 5 }],
  },
  {
    id: 103,
    route: { from: "Oslo", to: "Trondheim" },
    delayed: false,
    wagons: [
      { seats: 70, free: 20 },
      { seats: 70, free: 0 },
      { seats: 40, free: 10 },
    ],
  },
];

console.log(trains.length);   // 3
```

---

## A true/false property is already a condition

A property that holds `true` or `false` goes straight into an `if`. You do not need `=== true`. Use `!` for "not".

```ts
const trains = [
  { id: 101, delayed: false },
  { id: 102, delayed: true },
];

for (const t of trains) {
  if (t.delayed) {
    console.log(`Train ${t.id}: delayed`);
  } else {
    console.log(`Train ${t.id}: on time`);
  }
}
// Train 101: on time
// Train 102: delayed
```

**Input:** `delayed: true`. **Output:** the word `delayed`. For `false` the output is `on time`.

---

## Reach into an object inside an object

A property can hold another object. Use one dot for each level, read from left to right: the train, then its route, then the city.

```ts
const train = {
  id: 101,
  route: { from: "Oslo", to: "Bergen" },
};

console.log(train.route.from);   // Oslo
train.route.to = "Stavanger";
console.log(train.route.to);     // Stavanger
console.log(`Train ${train.id} (${train.route.from} to ${train.route.to})`);
// Train 101 (Oslo to Stavanger)
```

---

## Reach into a list inside an object

A property can also hold an array. Mix dots and `[index]` in the order the data is nested: object, property, index, property.

```ts
const train = {
  id: 101,
  wagons: [
    { seats: 60, free: 12 },
    { seats: 80, free: 30 },
  ],
};

console.log(train.wagons.length);      // 2
console.log(train.wagons[1].free);     // 30
```

Read `train.wagons[1].free` as: the train, its wagons, the second one, its free seats.

---

## A loop inside a loop

To go through every wagon of every train, loop over the trains, and inside it loop over `train.wagons`.

The total for each train has to start again at 0 for **each** train, so create it **inside** the outer loop:

```ts
const trains = [
  { id: 101, wagons: [{ free: 12 }, { free: 30 }] },
  { id: 102, wagons: [{ free: 5 }] },
];

for (const train of trains) {
  let totalFree = 0;                  // starts again for every train
  for (const wagon of train.wagons) {
    totalFree += wagon.free;
  }
  console.log(`Train ${train.id}: ${totalFree} free`);
}
// Train 101: 42 free
// Train 102: 5 free
```

**Watch out.** If you put `let totalFree = 0;` *before* the outer loop, the total never restarts and keeps growing:

```ts
const trains = [
  { id: 101, wagons: [{ free: 12 }, { free: 30 }] },
  { id: 102, wagons: [{ free: 5 }] },
];

let totalFree = 0;                    // BUG: it is never reset
for (const train of trains) {
  for (const wagon of train.wagons) {
    totalFree += wagon.free;
  }
  console.log(`Train ${train.id}: ${totalFree} free`);
}
// Train 101: 42 free
// Train 102: 47 free    <- wrong: 5 was expected
```

---

## One line per train, using every layer

Put the pieces together. Inputs come from three layers: the object itself, the nested object and the nested list.

**Input:** a train. **Output:** one line.

```ts
const trains = [
  {
    id: 102,
    route: { from: "Bergen", to: "Oslo" },
    delayed: true,
    wagons: [{ seats: 50, free: 5 }],
  },
];

for (const train of trains) {
  let totalFree = 0;
  for (const wagon of train.wagons) {
    totalFree += wagon.free;
  }
  const status = train.delayed ? "delayed" : "on time";
  console.log(
    `Train ${train.id} (${train.route.from} to ${train.route.to}): ${train.wagons.length} wagon(s), ${totalFree} free, ${status}`
  );
}
// Train 102 (Bergen to Oslo): 1 wagon(s), 5 free, delayed
```

`condition ? a : b` picks `a` when the condition is true and `b` when it is false. It is a short way to write the `if / else` from above.

---

## Find the biggest: keep the id and the number

To find "the train with the most free seats", remember the best one so far. When the thing you compare (the total) is worked out inside the loop, keep **two** things: the total and the id.

```ts
const trains = [
  { id: 101, wagons: [{ free: 12 }, { free: 30 }] },
  { id: 102, wagons: [{ free: 5 }] },
  { id: 103, wagons: [{ free: 20 }, { free: 0 }, { free: 10 }] },
];

let bestId = 0;
let bestFree = 0;
for (const train of trains) {
  let totalFree = 0;
  for (const wagon of train.wagons) {
    totalFree += wagon.free;
  }
  if (totalFree > bestFree) {
    bestFree = totalFree;
    bestId = train.id;
  }
}
console.log(`Most free seats: train ${bestId} with ${bestFree}`);
// Most free seats: train 101 with 42
```

If the thing you compare is a direct property, you can keep the whole object instead: `let best = list[0];`, then `if (item.score > best.score) { best = item; }`.

---

## Count and filter with a true/false property

`filter` keeps only the objects whose test is true, and returns a new list. The test can read a property, even a nested one.

```ts
const trains = [
  { id: 101, route: { from: "Oslo", to: "Bergen" }, delayed: false },
  { id: 102, route: { from: "Bergen", to: "Oslo" }, delayed: true },
  { id: 103, route: { from: "Oslo", to: "Trondheim" }, delayed: false },
];

const late = trains.filter((t) => t.delayed);
console.log(`Delayed: ${late.length}`);   // Delayed: 1

const fromOslo = trains.filter((t) => t.route.from === "Oslo");
console.log(`From Oslo: ${fromOslo.length}`);   // From Oslo: 2
for (const t of fromOslo) {
  console.log(`Train ${t.id} to ${t.route.to}`);
}
// Train 101 to Bergen
// Train 103 to Trondheim
```

`late` and `fromOslo` are new lists. `trains` is not changed.

---

## Find the biggest item inside nested lists

Same idea, one more layer. Remember the best wagon **and** which train it belongs to, because the wagon does not know its train.

```ts
const trains = [
  { id: 101, wagons: [{ seats: 60 }, { seats: 80 }] },
  { id: 102, wagons: [{ seats: 50 }] },
  { id: 103, wagons: [{ seats: 70 }, { seats: 70 }, { seats: 40 }] },
];

let widest = trains[0].wagons[0];
let widestTrain = trains[0].id;
for (const train of trains) {
  for (const wagon of train.wagons) {
    if (wagon.seats > widest.seats) {
      widest = wagon;
      widestTrain = train.id;
    }
  }
}
console.log(`Widest wagon: ${widest.seats} seats (train ${widestTrain})`);
// Widest wagon: 80 seats (train 101)
```

---

## Split a total with a true/false property

Two running sums, both starting at 0 outside the loops. After you work out one train's total, a boolean decides which sum gets it.

```ts
const trains = [
  { id: 101, delayed: false, wagons: [{ free: 12 }, { free: 30 }] },
  { id: 102, delayed: true, wagons: [{ free: 5 }] },
  { id: 103, delayed: false, wagons: [{ free: 20 }, { free: 0 }, { free: 10 }] },
];

let onTimeFree = 0;
let delayedFree = 0;
for (const train of trains) {
  let totalFree = 0;
  for (const wagon of train.wagons) {
    totalFree += wagon.free;
  }
  if (train.delayed) {
    delayedFree += totalFree;
  } else {
    onTimeFree += totalFree;
  }
}
console.log(`On time: ${onTimeFree}`);     // On time: 72
console.log(`Delayed: ${delayedFree}`);    // Delayed: 5
```

---

## Skip some, average, and find the top

`continue` jumps to the next round of the loop. Use it to skip objects you do not want to count. An average is a sum divided by how many.

```ts
const trains = [
  { id: 101, delayed: false, wagons: [{ free: 12 }, { free: 30 }] },
  { id: 102, delayed: true, wagons: [{ free: 99 }] },
  { id: 103, delayed: false, wagons: [{ free: 20 }, { free: 0 }, { free: 10 }] },
];

let topFree = 0;
let topTrain = 0;
for (const train of trains) {
  if (train.delayed) {
    continue;                        // skip delayed trains completely
  }
  let sum = 0;
  for (const wagon of train.wagons) {
    sum += wagon.free;
    if (wagon.free > topFree) {
      topFree = wagon.free;
      topTrain = train.id;
    }
  }
  console.log(`Train ${train.id}: average ${sum / train.wagons.length}`);
}
console.log(`Top wagon: ${topFree} free (train ${topTrain})`);
// Train 101: average 21
// Train 103: average 10
// Top wagon: 30 free (train 101)
```

The 99 free seats of the delayed train never count, because that train was skipped.

---

## Your turn 🎯

Open `exercises.md`. Same ideas with orders: each order has a customer object and a list of items. Take it one requirement at a time and run after each.

**Remember:** read layers left to right (dots for objects, `[index]` for lists). A loop inside a loop needs its total created inside the outer loop.
