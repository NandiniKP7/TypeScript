// day58.ts
// Run: npx tsx day58.ts      Check: npx tsc --noEmit --strict day58.ts

// ---- Given (copy exactly) ----
type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; items: string[] }
  | { status: "error"; message: string }
  | { status: "cancelled"; reason: string };

const incoming: unknown[] = [
  { status: "idle" },
  { status: "loading" },
  { status: "success", items: ["a", "b"] },
  { status: "error", message: "timeout" },
  { status: "cancelled", reason: "user closed the page" },
  { status: "success" },
  { status: "paused" },
  "loading",
  null,
  { status: "success", items: [1, 2] },
];

// ---- PROJECT: Request State Machine, part 3 ----
// Goal: check ten unknown values, print the valid ones as text, count the finished ones.

// 1. assertNever(value: never): never
//    Throws new Error(`Unhandled state: ${JSON.stringify(value)}`)

// 2. render(state: RequestState): string
//    One branch per variant. The last else returns assertNever(state).
//    idle      -> "idle: nothing requested yet"
//    loading   -> "loading: please wait"
//    success   -> "success: <n> items (<items joined with ", ">)"
//    error     -> "error: <message>"
//    cancelled -> "cancelled: <reason>"


 function render(state: RequestState): string
 {
    if(state.status=="idle")
    {
        return "idle: nothing requested yet"
    }
    else if(state.status=="cancelled")
    {
        return "cancelled:"+state.reason
    }
    else if(state.status=="loading")
    {
        return "loading: please wait"
    }
    else if(state.status=="error")
    {
        return "error:"+state.message
    }
    else if(state.status=="success")
    {
      return "success:" +state.items.length +"items" +state.items
    }
    return assertNever(state);
 }
// 3. isFinished(state: RequestState): boolean
//    true for success, error, cancelled. false for idle, loading.
//    Also ends with assertNever.
function isFinished(state:RequestState):boolean
{
    if(state.status=="success"||state.status=="error"||state.status=="cancelled")
    {
      return true
    }
    else if(state.status=="idle" || state.status=="loading")
    {
        return false
    }
    return assertNever(state)
}

// 4. isRequestState(value: unknown): value is RequestState
//    idle, loading   -> nothing else needed
//    success         -> items must be a list of text
//    error           -> message must be non-empty text
//    cancelled       -> reason must be non-empty text
//    anything else (unknown status, text, null) -> false
function isRequestState(value:unknown):value is RequestState
{
    return typeof value==
}

// 5. Go through incoming. For each value, numbers start at 1:
//    state  -> print "#<n> <render(state)>"
//    other  -> print "#<n> invalid state"
//    Keep the valid ones in a list named states (a RequestState[]).

// 6. Then print: Valid: <count> Invalid: <count>
//    Then print:  Finished: <count of valid states that are finished>

// Expected output:
// #1 idle: nothing requested yet
// #2 loading: please wait
// #3 success: 2 items (a, b)
// #4 error: timeout
// #5 cancelled: user closed the page
// #6 invalid state
// #7 invalid state
// #8 invalid state
// #9 invalid state
// #10 invalid state
// Valid: 5 Invalid: 5
// Finished: 3

// ---- CHALLENGE 1: Active requests ----
function isActive(state: RequestState): boolean {
  if (state.status == "loading") {
    return true;
  } else if (state.status == "cancelled") {
    return false;
  } else if (state.status == "error") {
    return false;
  } else if (state.status == "idle") {
    return false;
  } else if (state.status == "success") {
    return false;
  } else {
    return assertNever(state);
  }
}
function assertNever(value: never): never {
  throw new Error("Unhandled state:" + JSON.stringify(value));
}
// true only for loading. One branch per variant, ends with assertNever.
// Count the states in the states list that are active.
// Expected (after Finished: 3):
// Active: 1

// ---- CHALLENGE 2: List the invalid ones ----
// Go through incoming with the guard. Print the positions of the invalid
// values, each written with a #, joined with ", ".
// Expected (after the Active line):
// Invalid: #6, #7, #8, #9, #10

function isNonEmptyString(value:unknown):boolean
{
    return  value!=null && typeof value=="string" && value.trim()!=" "
}


function isGuard(value: unknown): value is RequestState {
  return (
    typeof value === "object" &&
    value != null &&
    "status" in value &&
    ((value.status == "cancelled" &&
      "reason" in value &&
      typeof value.reason == "string" && value.reason.trim()!="") ||
      (value.status == "error" &&
        "message" in value &&
        typeof value.message == "string" && value.message.trim()!="") ||
      value.status == "idle" ||
      value.status == "loading" ||
      (value.status == "success" &&
        "items" in value &&
        Array.isArray(value.items) &&
        value.items.every((item) => typeof item === "string") && value.items.length>0))
  );
}
let invalid: string[] = [];
for (let i = 0; i < incoming.length; i++) {
  const item = incoming[i];
  if (!isGuard(item)) {
    invalid.push("#" + (i + 1));
  }
}
console.log(invalid);
// ---- OPTIONAL STRETCH: CHALLENGE 3: Add a variant ----
// Payment has three variants, chosen by "method":
//   cash     (amount)
//   card     (amount, last4)
//   transfer (amount, bank)
// fee(p: Payment): number, ends in assertNever.
//   cash costs 0, card costs amount / 50, transfer costs 1.
// Then add a fourth variant: voucher (amount, code).
// Read the compiler error inside fee. Fix it (a voucher costs 0).
// Data:
//   { method: "cash", amount: 20 }
//   { method: "card", amount: 100, last4: "4242" }
//   { method: "transfer", amount: 300, bank: "North" }
//   { method: "voucher", amount: 50, code: "GIFT" }
// Print "<method>: <fee>" for each. Expected:
// cash: 0
// card: 2
// transfer: 1
// voucher: 0

// ---- OPTIONAL STRETCH: CHALLENGE 4: The run-time net ----
// Shape = { kind: "circle"; radius: number } | { kind: "square"; side: number }
// area(shape: Shape): number, ends in assertNever.
//   circle -> radius * radius * 3, square -> side * side
// const sneaky: any = { kind: "hexagon" };
// Call area(sneaky) inside try / catch. Print "Caught: " + the error message.
// Use the assertNever from the project. Expected:
// Caught: Unhandled state: {"kind":"hexagon"}
