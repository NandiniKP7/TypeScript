// Day 41 Exercises: Type Inference
// Complete each TODO yourself. No solutions or hints included.
// Run: npx tsx day41-exercises.ts


// ============================================================
// MAIN PROJECT: Notes v3
// ============================================================
// Goal: an app with one settings object, printed before and after changes.
//
// General rules
// - Do NOT write types on variables that already have a value.
//   (Let TypeScript infer them.)
// - App name: Notes, version 3.
// - Settings are ONE object with three properties:
//     theme:         "dark"
//     fontSize:      14
//     notifications: true
//
let appName="Notes , version 3"
let settings={theme:"dark",fontSize:14, notifications:true}
console.log(appName)
console.log(settings)
settings.fontSize=settings.fontSize+2
settings.theme="light"
settings.notifications=!(settings.notifications)
console.log(settings)
console.log("today")

// Steps:
//   1. Print the app title.
//   2. Print the settings (under a heading).
//   3. Change the settings:
//        theme         -> "light"
//        fontSize      -> 2 more than before
//        notifications -> the opposite of before
//   4. Print the settings again (under a second heading).
//   5. Print a "last saved" line with the text "today".
//
// TODO: Define everything, then print:
// Notes v3
// --- current settings ---
// theme: dark
// fontSize: 14
// notifications: true
// --- after changes ---
// theme: light
// fontSize: 16
// notifications: false
// last saved: today



// ============================================================
// CHALLENGE 1: Guess the Types
// ============================================================
// Goal: Read inferred types by forcing errors.
//
// Declare:
 const a = 42;
let b = 42;
const c = [true, false];
//

// For each one, write a line that assigns it to a variable of
// type "x" (a literal type), for example:
//   const t1: "x" = a;
//
// Run: npx tsc --noEmit --strict day41.ts
// Then write the three types you read from the errors in a comment.
//
// TODO: Expect three compile errors ending with:
// Type '42' is not assignable to type '"x"'.
// Type 'number' is not assignable to type '"x"'.
// Type 'boolean[]' is not assignable to type '"x"'.



// ============================================================
// CHALLENGE 2: Remove the Noise
// ============================================================
// Goal: Delete types that are not needed.
//
// Start with this code. Remove every type annotation that is not
// needed. The program output must stay the same.
//
const city= "Lima";
 const year= 2024;
let visits= 0;
 const tags = ["a", "b"];
let note: string;
 visits += 1;
  note = `${city} ${year} ${visits} ${tags.length}`;
 console.log(note);
//
//

// ============================================================
// CHALLENGE 3: const or let (OPTIONAL STRETCH)
// ============================================================
// Goal: See widening in action.
//
// - Create const level = "easy"
// - Create let difficulty = "easy"
// - Change difficulty to "hard".
// - Print level, then difficulty.
// - Then try level = "hard", read the error, and keep it as a comment.
//
// TODO: Print (before the error line):
// easy
// hard
//
// The error to find: Cannot assign to 'level' because it is a constant.

const level ='easy'
let difficulty = "easy"
difficulty = "hard"
console.log(level)
console.log(difficulty)
// ============================================================
// CHALLENGE 4: Player Profile (OPTIONAL STRETCH)
// ============================================================
// Goal: Build an object and use its inferred types.
//
// Create a player object with NO type annotations:
let player ={ name:"kai", level:3, scores:[10,20,30], online:false}
player.level=player.level+1
player.scores=[...player.scores,40]
player.online=!player.online

//
console.log(player.name, "level" ,player.level,"online" ,player.online)
let total=player.scores.reduce((acc,r)=> acc+r,0)
console.log("Total:",total)
// Then:
//   - add 1 to level
//   - set online to true
//   - add 40 to the end of scores
//   - print: Kai level 4 online true
//   - print the total of scores, using a for...of loop and a
//     running total

//
// TODO: Define everything, then print:
// Kai level 4 online true
// Total: 100