// Day 56 Exercises: Request State Machine, part 1
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day56-exercises.ts
// Type check: npx tsc --noEmit --strict day56-exercises.ts
//
// Note: the project and Challenge 1 both ask for a function called
// describe. In one file you need different names for them (or one
// file per exercise).

// ============================================================
// MAIN PROJECT: Request State Machine, part 1
// ============================================================
// Goal: describe each request state in one line, then count the
// spinners and the items shown.
//
// General rules
// - Every parameter and return value must have a type.
// - Use this type and data (copy it as real code below):
//
type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; items: string[] }
  | { status: "error"; message: string };
//
const states: RequestState[] = [
  { status: "idle" },
  { status: "loading" },
  { status: "success", items: ["apple", "pear", "plum"] },
  { status: "error", message: "server not found" },
];
//
function describeState(st: RequestState): string {
  if (st.status == "idle") {
    return st.status + ":" + "idle: nothing requested yet";
  } else if (st.status == "loading") {
    return st.status + ":" + "loading: please wait";
  } else if (st.status == "success") {
    return st.status + ":" + "success:" + st.items.length + "items" +st.items;
  } else if (st.status == "error") {
    return "Error:" + st.message;
  }
  return "0";
}

function showSpinner(st:RequestState):boolean
{
 if(st.status==="loading")
 {
  return true
 }
 return false
}
let spinnercount=0
let ItemsCount=0
for(const st of states)
{
    console.log(describeState(st))
    if(showSpinner(st)==true)
    {
        spinnercount++
    }
    if(st.status=="success")
    {
        ItemsCount=ItemsCount+st.items.length
    }

}
console.log("Spinners needed:",spinnercount)
console.log("Items Shown",ItemsCount)
// Steps
// 1. Write a function describe that turns one state into one line:
//      idle:     idle: nothing requested yet
//      loading:  loading: please wait
//      success:  success: <count> items (<items joined with ", ">)
//      error:    error: <message>
// 2. Write a function showSpinner that says whether a spinner is
//    needed. A spinner is needed only while loading.
// 3. Go through the four states in order and print the description
//    of each.
// 4. In the same loop, count the spinners and the items shown
//    (items are shown only in a success state).
// 5. After the loop, print the two counts.
//
// Expected output:
// idle: nothing requested yet
// loading: please wait
// success: 3 items (apple, pear, plum)
// error: server not found
// Spinners needed: 1
// Items shown: 3

// TODO: your code here

// ============================================================
// CHALLENGE 1: Door
// ============================================================
// Goal: narrow a two-member union.
//
// Rules
// - Define Door as one of:
//     { state: "open"; width: number }
//     { state: "closed" }
// - Write describe(door: Door): string that returns
type doorOpen = { state: "open"; width: number };
type doorclose = { state: "closed" };
type Door = doorOpen | doorclose;
function describe(door: Door): string {
  if (door.state === "open") {
    return "open door of " + door.width;
  }
  return "closed door";
}
//   "open <width> cm" or "closed".
// - Print the result for an open door of width 80, a closed door,
//   and an open door of width 120.
//
// Expected output:
const d: Door = { state: "open", width: 80 };
console.log(describe(d));
const e: Door = { state: "closed" };
console.log(describe(e));
// open 120 cm
const f: Door = { state: "open", width: 120 };
console.log(describe(f));
// TODO: your code here

// ============================================================
// CHALLENGE 2: Shapes
// ============================================================
// Goal: narrow three members and use them in a loop.
//
// Rules
// - Define Shape with three members, discriminated by kind:
//     "circle" with radius
//     "rectangle" with width and height
//     "square" with side
// - Write area(shape: Shape): number. Use 3 for pi, so a circle
//   is radius * radius * 3.
// - Data:
const shapes: Shape[] = [
  { kind: "circle", radius: 2 },
  { kind: "rectangle", width: 3, height: 5 },
  { kind: "square", side: 4 },
];
// - Print one line per shape: <kind>: <area>
// - Then print the total area.
//
type circle = { kind: "circle"; radius: number };
type rectangle = { kind: "rectangle"; width: number; height: number };
type square = { kind: "square"; side: number };

type Shape = circle | rectangle | square;

function area(sh: Shape): number {
  if (sh.kind == "circle") {
    return sh.radius * sh.radius * 3;
  } else if (sh.kind == "rectangle") {
    return sh.width * sh.height;
  }
  return sh.side * sh.side;
}
let total = 0;
for (const sh of shapes) {
  console.log(sh.kind + ":" + area(sh));
  total = total + area(sh);
}
// Expected output:
// circle: 12
// rectangle: 15
// square: 16
// Total: 43

// TODO: your code here

// ============================================================
// CHALLENGE 3 (OPTIONAL STRETCH): Inbox
// ============================================================
// Goal: count by member inside a loop.
//
// Rules
// - Define Message with type as the discriminant:
//     "text" with body (text)
//     "image" with url (text) and width (number)
//     "ping" with nothing else
// - List: a text "hello", an image "a.png" with width 300, a ping,
//   a text "bye".
// - Print the total number of characters in all text bodies, and
//   the number of pings. Images are ignored.
//
// Expected output:
// Characters: 8
// Pings: 1

// TODO: your code here

// ============================================================
// CHALLENGE 4 (OPTIONAL STRETCH): Success or Failure
// ============================================================
// Goal: use a true / false discriminant.
//
// Rules
// - Define Result as one of:
//     { ok: true; value: number }
//     { ok: false; error: string }
// - Write divide(a: number, b: number): Result.
//   When b is 0 it returns the failure with the error
//   "cannot divide by zero". Otherwise it returns the value.
// - For the pairs 10 / 4, 5 / 0 and 9 / 3 print one line each.
//
// Expected output:
// 10 / 4 = 2.5
// 5 / 0 failed: cannot divide by zero
// 9 / 3 = 3

// TODO: your code here
