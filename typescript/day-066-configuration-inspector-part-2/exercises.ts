// day66.ts   Run: npx tsx day66.ts   Check: npx tsc --noEmit --strict day66.ts
// Order: Project (steps 1-8), then Challenge 1, then Challenge 2. Challenges 3-4 are optional.

// ---- DATA (copy exactly, uncomment) ----
type Config = {
  appName: string;
  host: string;
  port: number;
  debug: boolean;
  retries: number;
  secure: boolean;
};
type SettingName = "appName" | "host" | "port" | "debug" | "retries" | "secure";
const defaults: Config = {
  appName: "Portal",
  host: "localhost",
  port: 80,
  debug: false,
  retries: 1,
  secure: false,
};
const current: Config = {
  appName: "Portal",
  host: "localhost",
  port: 8080,
  debug: true,
  retries: 3,
  secure: false,
};
const names: SettingName[] = [
  "appName",
  "host",
  "port",
  "debug",
  "retries",
  "secure",
];

// ======== PROJECT ========
// 1. Print "Settings changed from defaults:".
let changed = 0;
console.log("Settings changed from defaults:")
for (const setting of names) {
  if (defaults[setting] != current[setting]) {
    console.log(setting +" : "+defaults[setting] +"--->"+current[setting])
    changed++
  }
}
console.log("Changed:" ,changed +"of "+names.length)
// 2. Loop over names; if current differs from defaults, print "  <name>: <default> -> <current>"
//    (e.g. "  port: 80 -> 8080"; nothing for host) and count it.
// 3. After the loop print "Changed: <count> of <number of names>" (e.g. "Changed: 3 of 6").
//----------------------------------------------
type Environment={ [name:string]:string}
const env:Environment ={
   PORT :"9090" ,
   DEBUG: "false",
   MODE :"test"
}
const keys: string[] = ["PORT", "HOST", "DEBUG", "MODE"];
console.log("Environment Overrides")

for( const key of keys)
{
    console.log("  " + key + " = " + (env[key] ?? "(not set)"));
}
// 4. Make the type Environment (text keys, text values).
// 5. Make env of type Environment with PORT "9090" and DEBUG "false", then add MODE "test" with brackets.
// 6. Print "Environment overrides:".
// 7. Loop over ["PORT", "HOST", "DEBUG", "MODE"]; print "  <name> = <env value>",
//    or "  <name> = (not set)" if env has no such key (e.g. "  HOST = (not set)").
// 8. Print "Variables set: <number of keys in env>" (e.g. "Variables set: 3").
// Counts and values come from code, never typed by hand.
//
// Expected:
// Settings changed from defaults:
//   port: 80 -> 8080
//   debug: false -> true
//   retries: 1 -> 3
// Changed: 3 of 6
// Environment overrides:
//   PORT = 9090
//   HOST = (not set)
//   DEBUG = false
//   MODE = test
// Variables set: 3

// ======== CHALLENGE 1: Read any setting ========
// 1. Write readSetting(c: Config, name: SettingName) returning that setting's value (type string | number | boolean).
// 2. Print "Current port: <readSetting(current, "port")>", "Default port: <readSetting(defaults, "port")>",
//    "Current appName: <readSetting(current, "appName")>".
// Expected: Current port: 8080 / Default port: 80 / Current appName: Portal
function readSetting(c: Config, name: SettingName):string | number | boolean
{
    return c[name]
}
console.log(readSetting(current,"port"))
// ======== CHALLENGE 2: Fallback values ========
// Use the env from the project (do not declare it again). It has no HOST and no LOG.
// 1. host = env["x"], or current.host if missing.
// 2. mode = env["MODE"], or "dev" if missing.
// 3. logLevel = env["LOG"], or "info" if missing.
// 4. Print "Effective host: <host>", "Effective mode: <mode>", "Effective log level: <logLevel>".
// Expected: Effective host: localhost / Effective mode: test / Effective log level: info

const host =env["HOST"]?? current.host
const mode=env["MODE"] ??"dev"
const loglevel=env["LOG"]??"info"
console.log("Effective host:",host)
console.log("Effective mode:",mode)
console.log("Effective log level:",loglevel)
// ======== OPTIONAL: CHALLENGE 3: Count the setting types ========
// 1. Make an empty dictionary of counts (text keys, number values).
// 2. Loop over names; find typeof current[name] and add 1 to that type's count.
// 3. Print the dictionary with one console.log.
// Expected: { string: 2, number: 2, boolean: 2 }
type Count={[name:string]:number}
const counts:Count={}
for(const n of names)
{
    const t =typeof current[n]
    counts[t]=(counts[t] ??0)+1
}


// ======== OPTIONAL: CHALLENGE 4: Record the changes ========
// 1. Make an empty dictionary changes (text keys, text values).
// 2. Loop over names; for each changed setting store "<default> -> <current>" under its name
//    (changes["port"] is "80 -> 8080"; changes["secure"] is undefined).
// 3. Declare: const newPort: Config["port"] = current.port;
// 4. Print "Recorded changes: <number of keys>", "port: <changes value or "unchanged">",
//    "secure: <changes value or "unchanged">", "newPort + 1 = <newPort + 1>".
// Expected: Recorded changes: 3 / port: 80 -> 8080 / secure: unchanged / newPort + 1 = 8081
