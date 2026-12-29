// day65.ts
// Run: npx tsx day65.ts      Check: npx tsc --noEmit --strict day65.ts

// ---- Data (copy exactly) ----
const config = {
  appName: "Portal",
  host: "localhost",
  port: 8080,
  debug: true,
  retries: 3,
  secure: false,
};

// ---- PROJECT: Configuration inspector, part 1 ----
// Goal: inspect config WITHOUT naming its properties: list the keys, show
// each setting with its type, list the flags that are on, and add up the
// number settings.
//
// 1. Print: Keys: <all keys joined with ", ">
const keysOfConfig: string[] = Object.keys(config);
// 2. Print: Number of settings: <count>
keysOfConfig.length;
// 3. For every setting print: <key> = <value> (<type>)
//    <type> is the word given by typeof the value. Use the order of the object.
//    Example: port = 8080 (number)      secure = false (boolean)
const entriesofConfig = Object.entries(config);
for (const e of entriesofConfig) {
  console.log(e[0] + "=" + e[1] + "(" + typeof e[1] + ")");
}
// 4. Print: Enabled flags: <keys whose value is exactly true, joined with ", ">
let enabledFlags: string[] = [];
for (const e of entriesofConfig) {
  if (e[1] === true) {
    enabledFlags.push(e[0]);
  }
}
console.log(enabledFlags.join(','))
// 5. Print: Sum of number settings: <sum>
//    Add only the values that are numbers (text and flags are skipped).
// 6. Do not write any property name of config in your code below the data
//    (no config.port).

// Expected output:
// Keys: appName, host, port, debug, retries, secure
// Number of settings: 6
// appName = Portal (string)
// host = localhost (string)
// port = 8080 (number)
// debug = true (boolean)
// retries = 3 (number)
// secure = false (boolean)
// Enabled flags: debug
// Sum of number settings: 8083

// Check yourself:
// [ ] Output matches exactly.
// [ ] tsc shows no errors.
// [ ] Add "timeout: 30," to config. Number of settings becomes 7, a new line
//     appears in the list, and the sum becomes 8113. Remove it afterwards.
// [ ] Set secure to true. Enabled flags become "debug, secure". Change it back.

// ---- CHALLENGE 1: Disabled flags ----
// Print: Disabled flags: <keys whose value is exactly false, joined with ", ">
// Expected (after "Sum of number settings: 8083"):
// Disabled flags: secure
const values = Object.values(config);
let sum = 0;

for (const v of values) {
  if (typeof v === "number") {
    sum = sum + v;
  }
}
const entries = Object.entries(config);
let keys: string[] = [];
for (const e of entries) {
  if (e[1] === false) {
    keys.push(e[0]);
  }
}
console.log("Sum of number settings:", sum);
console.log("Disabled flags:", keys.join(","));

// ---- CHALLENGE 2: One-line summary ----
// Print all settings on ONE line as key=value pairs separated by "; ".
// Expected (after the Challenge 1 line):
// appName=Portal; host=localhost; port=8080; debug=true; retries=3; secure=false
const settings: string[] = [];
for (const e of entries) {
  settings.push(e[0] + "=" + e[1]);
}

console.log(settings.join(";"));
// ---- OPTIONAL STRETCH: CHALLENGE 3: Stock report ----
// const stock = { pens: 12, lamps: 0, desks: 3, chairs: 0 };
// For each item print "<name>: <n> left", or "<name>: sold out" when the count is 0.
// Expected (after the Challenge 2 line):
// pens: 12 left
// lamps: sold out
// desks: 3 left
// chairs: sold out

// ---- OPTIONAL STRETCH: CHALLENGE 4: Profile scanner ----
// const profile = { name: "Ana", age: 31, admin: true, city: "Oslo", active: false, level: 4 };
// Print: the keys whose value is text, the sum of the number values, and the
// keys of flags that are true (active: false must NOT be included).
// Expected (after the Challenge 3 lines):
// Text keys: name, city
// Number sum: 35
// True flags: admin
