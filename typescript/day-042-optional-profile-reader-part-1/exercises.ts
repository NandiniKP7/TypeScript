// Day 42 Exercises: null and undefined
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day42-exercises.ts

// ============================================================
// MAIN PROJECT: Profiles and Nicknames
// ============================================================
// Goal: handle a value that may be missing (null) and a lookup
// that may find nothing.
//
// General rules
// - Every parameter and return value must have a type.
type Profile = { name: string; nickname: string | null };
const profiles: Profile[] = [
  { name: "Ana", nickname: "Annie" },
  { name: "Ben", nickname: "" },
  { name: "Cara", nickname: "Cee" },
];
// - Use these three profiles:
//     Ana  (nickname "Annie")
//     Ben  (nickname null, meaning no nickname)
//     Cara (nickname "Cee")
//
// Steps:
//   1. Print one line per person:
for (const p of profiles) {
  if (p.nickname !== undefined) {
    console.log(p.name, "goes by", p.nickname);
  } else {
    console.log(p.name, "has no nick name");
  }
}

//        - with a nickname:    <name> goes by <nickname>
//        - without a nickname: <name> has no nickname
//   2. Look up the names "Ben" and "Zed" in the profiles.
//      For each lookup print:
function lookup(profiles: Profile[], name: string){
  for (const p of profiles) {
    if (p.name !== undefined && p.name.toLowerCase().includes(name.toLowerCase()) )
      {
      console.log("found:", p.name);
    }
    else
    {
      console.log("not found: No profile for",p.name)
    }

  }
}
//        - if found:     Found: <name>
//        - if not found: No profile for <name>
//
// TODO: Define everything, then print:
// Ana goes by Annie
// Ben has no nickname
// Cara goes by Cee
// Found: Ben
// No profile for Zed

// ============================================================
// CHALLENGE 1: Shout or Nothing
// ============================================================
// Goal: Guard a null.
//
function shout(text: string | null): string {
  if (typeof text === "string") return text.toUpperCase() + "!";
  else return "...";
}
//   - Returns the text in capital letters with ! at the end.
//   - Returns "..." when the text is null.
//
// Calls:
console.log(shout("hello"));
console.log(shout(null));
//
// TODO: Define shout, then print:
// HELLO!
// ...

// ============================================================
// CHALLENGE 2: First Big Number
// ============================================================
// Goal: Handle the undefined that find can give back.
//
// For each list, find the FIRST number above 5:
//   [3, 8, 2, 11]
//   [1, 2, 3]
// Print:
//   - First: <number>   when there is a match
//   - None              when there is no match
//
// TODO: Define everything, then print:
// First: 8
// None

function firstNumber(list: number[]): number | string {
  let result: string | number = "no match yet";
  if (list.length > 0) {
    for (let i = 0; i < list.length; i++) {
      if (list[i] > 5) {
        result = list[i];
        break;
      } else {
        result = "Not match";
      }
    }
    return result;
  } else {
    return "none";
  }
}

// ============================================================
// CHALLENGE 3: Missing or Empty (OPTIONAL STRETCH)
// ============================================================
// Goal: Tell undefined and null apart.
//
// valueStatus(value: string | null | undefined): string
//   - undefined  -> "never set"
//   - null       -> "empty"
//   - a string   -> "text: <value>"
//   - The empty string "" is still text.
//
function valueStatus(value: string | null | undefined): string
{
   if(value ===undefined)
   {
   return "Never Set"
   }
   else if(value?.length == null)
   {
    return "Null"
   }
   else if(typeof value==="string")
   {
    return "Text: "+value
   }
   else if(value=="") {
    return "Text:"
   }
  return ''
}

// Calls: undefined, null, "hi", ""
//
// TODO: Define valueStatus, then print:
// never set
// empty
// text: hi
// text:

// ============================================================
// CHALLENGE 4: Stock Count (OPTIONAL STRETCH)
// ============================================================
// Goal: Combine null, loops and a running total.
//
// Items (count is a number, or null meaning "not counted yet"):
//   Cable  4
//   Mouse  null
//   Screen 2
//   Dock   null
//
// Loop over the items with for...of.
//   - Print "<name>: <count>" for counted items.
//   - Print "<name>: not counted" for the others.
// Then print the total of the counted items, and how many items
// were not counted.
//
// TODO: Define everything, then print:
// Cable: 4
// Mouse: not counted
// Screen: 2
// Dock: not counted
// Total counted: 6
// Not counted: 2
