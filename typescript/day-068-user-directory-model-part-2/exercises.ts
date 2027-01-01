// day68.ts   Run: npx tsx day68.ts   Check: npx tsc --noEmit --strict day68.ts
// Order: Project (steps 1-7), then Challenge 1, then Challenge 2. Challenges 3-4 are optional.
// New file; do not copy day67.ts. tsc shows "Cannot find name 'Directory'" until step 1 is done.

// ---- DATA (copy exactly, uncomment) ----

interface Address
{
    city:string;
    country:string
}
interface User
{
    id:number
    name:string
    address:Address
    tags:string[]
}
interface Admin extends User
{
    permissions:string[]
}
interface Directory
{
    company:string
    owner:string
    users:User[]
    admins:Admin[]
}
const directory: Directory = {
  company: "Acme",
  owner: "Zoe",
  users: [
    { id: 1, name: "Ana", address: { city: "Oslo", country: "Norway" }, tags: ["new", "vip"] },
    { id: 2, name: "Ben", address: { city: "Lyon", country: "France" }, tags: [] },
    { id: 3, name: "Cara", address: { city: "Oslo", country: "Norway" }, tags: ["vip"] },
  ],
  admins: [
    {
      id: 4, name: "Dan",
      address: { city: "Oslo", country: "Norway" },
      tags: ["staff"],
      permissions: ["read", "write", "delete"],
    },
  ],
};

// ======== PROJECT: User directory model, part 2 ========
// 1. Write the interfaces above the data (README "An interface can use another interface", "extends"):
//    Address (city, country), User (readonly id: number, name, address: Address, tags: string[]),
//    Admin extends User (adds permissions: string[]), Directory (company, owner, users: User[], admins: Admin[]).
// 2. Print "Directory: <company> (owner <owner>)".
//      INPUT: company "Acme", owner "Zoe"   OUTPUT: "Directory: Acme (owner Zoe)"

console.log("company: " ,directory.company +" owner: ",directory.owner )
// 3. Write formatUser(user: User): string returning "<name> from <city>, <country> [<tags joined by ", ">]",
//    or "[no tags]" when the tags list is empty. Print one line per user. (README "Empty lists and joining")
//      INPUT: Ana, Oslo, Norway, tags ["new", "vip"]   OUTPUT: "Ana from Oslo, Norway [new, vip]"
//      INPUT: Ben, Lyon, France, tags []               OUTPUT: "Ben from Lyon, France [no tags]"
function formatUser(user:User):string{
    if(user.tags.length>0)
    {
        return user.name +"from "+user.address.city +","+ user.address.country +user.tags
    }
    return user.name +"from "+user.address.city +","+ user.address.country +"[no tags]"

}
for(const u of directory.users)
{
   console.log(formatUser(u))
}
// 4. Write formatAdmin(admin: Admin): string returning "Admin " + formatUser(admin) + " can <permissions joined by ", ">".
//    Print one line per admin. (An Admin can be passed where a User is expected.)
//      INPUT: Dan, Oslo, Norway, tags ["staff"], permissions ["read", "write", "delete"]
//      OUTPUT: "Admin Dan from Oslo, Norway [staff] can read, write, delete"

function formatAdmin(admin:Admin):string
{
     return "Admin " + formatUser(admin) + " can " + admin.permissions.join(", ")
}
for(const a of directory.admins)
{
    console.log(formatAdmin(a))
}
// 5. Make one list everyone (type User[]) holding the users and the admins.
//    Print "People: <total> (<users> users, <admins> admin)". (README "Lists of people, counting and totals")
//      INPUT: 3 users and 1 admin   OUTPUT: "People: 4 (3 users, 1 admin)"
//    Note: the words "users" and "admin" are printed as shown, whatever the numbers are.

const everyone: User[] = [...directory.users, ...directory.admins]
console.log("People:", everyone.length, "(" + directory.users.length + " users, " + directory.admins.length + " admin)")
// 6. Print "In Norway: <count>" for everyone whose address country is Norway.
//      INPUT: Ana, Ben, Cara, Dan   OUTPUT: "In Norway: 3"
const norwayusers =directory.users.filter((t)=>t.address.country=="Norway")
const norwayAdmin =directory.admins.filter((t)=>t.address.country=="Norway")
const total=norwayusers.length+norwayAdmin.length
console.log("In Norway:", total)
// 7. Print "Admins who can delete: <names joined by ", ">": only admins whose permissions include "delete".
//      INPUT: the admins (only Dan has "delete")   OUTPUT: "Admins who can delete: Dan"
//
let adminNames:string[]=[]
for( const a of directory.admins)
{
   if(a.permissions.includes("delete"))
   {
    adminNames.push(a.name)
   }
}
console.log("Admins who can delete:", adminNames.join(','))

// Expected:
// Directory: Acme (owner Zoe)
// Ana from Oslo, Norway [new, vip]
// Ben from Lyon, France [no tags]
// Cara from Oslo, Norway [vip]
// Admin Dan from Oslo, Norway [staff] can read, write, delete
// People: 4 (3 users, 1 admin)
// In Norway: 3
// Admins who can delete: Dan
//
// Check yourself:
// [ ] Output matches exactly.
// [ ] Remove permissions from Dan: tsc says it is missing. Put it back.
// [ ] Remove Dan's "delete": last line becomes "Admins who can delete: ". Put it back.
// [ ] formatUser(directory.admins[0]) compiles, because an Admin is a User.

// ======== CHALLENGE 1: Count the tags (running total) ========
// 1. Make a number total starting at 0. Loop over everyone and add each person's number of tags.
// 2. Print "Tags in total: <total>".
//      INPUT: tag counts 2, 0, 1, 1   OUTPUT: "Tags in total: 4"
// Expected: Tags in total: 4
let tagsTotal = 0
for(const person of everyone)
{
  tagsTotal += person.tags.length
}
console.log("Tags in total:", tagsTotal)

// ======== CHALLENGE 2: A super admin (README "Extending twice") ========
// 1. Write interface SuperAdmin extends Admin, adding level: number.
// 2. Make boss: SuperAdmin with id 5, name "Zoe", address Oslo/Norway, no tags,
//    permissions "read", "write", "delete", "grant", level 3.
// 3. Print formatAdmin(boss), then "Level: <level>".
// Expected:
// Admin Zoe from Oslo, Norway [no tags] can read, write, delete, grant
// Level: 3
interface SuperAdmin extends Admin
{
    level:number
}
const boss: SuperAdmin = {
  id: 5,
  name: "Zoe",
  address: { city: "Oslo", country: "Norway" },
  tags: [],
  permissions: ["read", "write", "delete", "grant"],
  level: 3,
}
console.log(formatAdmin(boss))
console.log("Level:", boss.level)
// ======== OPTIONAL: CHALLENGE 3: Names by country ========
// 1. Write namesByCountry(list: User[]) returning a dictionary: country -> list of names from that country.
// 2. Call it with everyone. Print one line per country, "<country>: <names joined by ", ">",
//    in the order the countries first appear.
// Expected:
// Norway: Ana, Cara, Dan
// France: Ben

// ======== OPTIONAL: CHALLENGE 4: Company costs ========
// Use NEW data and NEW interfaces; keep this apart from the directory code.
// 1. Interfaces: Employee (readonly id, name, salary), Manager extends Employee (adds reports: Employee[]),
//    Company (name, managers: Manager[]).
// 2. Data: company "Acme"; manager Zoe (id 1, salary 7000) with reports Ana (id 2, 4000) and Ben (id 3, 3500);
//    manager Yan (id 4, salary 6500) with report Cara (id 5, 4200).
// 3. Write teamCost(m: Manager): number = manager's salary + the reports' salaries.
//      INPUT: teamCost(Zoe)   OUTPUT: 14500
//      INPUT: teamCost(Yan)   OUTPUT: 10700
// 4. Print one line per manager and the total.
// Expected:
// Zoe: 2 report(s), team cost 14500
// Yan: 1 report(s), team cost 10700
// Acme total: 25200