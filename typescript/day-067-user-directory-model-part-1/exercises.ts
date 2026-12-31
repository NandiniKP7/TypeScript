// day67.ts   Run: npx tsx day67.ts   Check: npx tsc --noEmit --strict day67.ts
// Order: Project (steps 1-7), then Challenge 1, then Challenge 2. Challenges 3-4 are optional.
// Challenge 4 changes the data, so write it last.

// ---- DATA (copy exactly, uncomment; step 1 adds its type) ----
const users: User[] = [
  {
    id: 1,
    name: "Ana",
    email: "ana@corp.com",
    phone: "555-0101",
    active: true,
  },
  { id: 2, name: "Ben", email: "ben@corp.com", active: true },
  {
    id: 3,
    name: "Cara",
    email: "cara@corp.com",
    phone: "555-0103",
    active: false,
    nickname: "cc",
  },
  { id: 4, name: "Dan", email: "dan@corp.com", active: true },
];

// ======== PROJECT: User directory model, part 1 ========
// 1. Write interface User: readonly id (number), name (string), email (string),
//    optional phone (string), active (boolean). Then type the data as User[]. (README §1, 2, 4)
interface User {
  readonly id: number;
  name: string;
  email: string;
  phone?: string;
  active: boolean;
  nickname?: string;
}
// 2. Write formatUser(user: User): string returning "#<id> <name> <<email>> <phone>",
//    or "no phone" as the last part when there is none. The < > around the email
//    are printed as text. (README §3, 5)
//      INPUT:  Ana (phone "555-0101")  OUTPUT: "#1 Ana <ana@corp.com> 555-0101"
//      INPUT:  Ben (no phone)          OUTPUT: "#2 Ben <ben@corp.com> no phone"
function formatUser(user: User): String {
  if (user.phone !== undefined) {
    return "#" + user.id + user.name + "(" + user.email + user.phone + ")";
  } else {
    return "#" + user.id + user.name + "(" + user.email + "no phone)";
  }
}
// 3. Print formatUser for every user, one per line.
for (const user of users) {
  console.log(formatUser(user));
}
// 4. Write activeUsers(list: User[]): User[] and print "Active: <count>" using it. (README §6)
//      INPUT:  the four users   OUTPUT: Ana, Ben, Dan, so "Active: 3"
function activeUsers(list: User[]): User[] {
  let activeusersCount = 0;
  let activeUsers: User[] = [];
  for (const user of users) {
    if (user.active === true) {
      activeusersCount++;
      activeUsers.push(user);
    }
  }
  console.log("ActiveUsers:",activeusersCount)
  return activeUsers;
}
console.log(activeUsers(users))
// 5. With a loop, count the users that have a phone and print "With a phone: <count>". (README §6)
//      INPUT:  the four users   OUTPUT: "With a phone: 2"   (Ana and Cara)
let phoneusers = 0;
for (const user of users) {
  if (user.phone !== undefined) {
    phoneusers++;
    console.log(user.name);
  }
}

// 6. Write findById(list: User[], id: number): User | undefined. Find user 2, give that
//    user the phone "555-0102" (only if found), and print their formatUser line. (README §7)
//      INPUT:  findById(users, 2)   OUTPUT: the Ben user
//      INPUT:  findById(users, 9)   OUTPUT: undefined
function findById(list: User[], id: number): User | undefined {
  for (const user of list) {
    if (user.id === id) {
      return user;
    }
  }
  return undefined;
}
let returnUser:User|undefined =findById(users, 2)
if(returnUser!==undefined)
{
 formatUser(returnUser)
}
// 7. Print "Found 9: <true or false>": true when findById(users, 9) found a user. (README §7)
//      INPUT:  findById(users, 9)   OUTPUT: "Found 9: false"
function findsById(list: User[], id: number): string {
  for (const user of list) {
    if (user.id === id) {
      return "Found " + id + ": true";
    }
  }
  return "Found " + id + ": false";
}
console.log(findsById(users, 9));
//
// Expected:
// #1 Ana <ana@corp.com> 555-0101
// #2 Ben <ben@corp.com> no phone
// #3 Cara <cara@corp.com> 555-0103
// #4 Dan <dan@corp.com> no phone
// Active: 3
// With a phone: 2
// #2 Ben <ben@corp.com> 555-0102
// Found 9: false
//
// Check yourself:
// [ ] Output matches exactly.
// [ ] Write users[0].id = 9; temporarily: tsc says "Cannot assign to 'id' because it is a read-only property". Remove it.
// [ ] Change Dan's active to false: "Active: 2". Change it back.
// [ ] tsc shows no errors and you never use any.

// ======== CHALLENGE 1: Inactive users (README §6) ========
// 1. Make an empty list of names. Loop over users; add the name of each user who is not active.
// 2. Print "Inactive: <names joined by ", ">".
// Expected: Inactive: Cara
let inactiveUsers:string[] = [];
for (const user of users) {
  if (user.active === false) {
    inactiveUsers.push(user.name);
  }
}
console.log("Inactive:",inactiveUsers);

// ======== CHALLENGE 2: Optional nickname (README §2, 3) ========
// 1. Add an optional nickname (string) to User, and give Cara the nickname "CC".
// 2. Write displayName(user: User): string returning "<name> (<nickname>)" when there is a
//    nickname, otherwise just the name.
// 3. Print displayName for every user.
//      INPUT:  Cara (nickname "CC")   OUTPUT: "Cara (CC)"
//      INPUT:  Ana (no nickname)      OUTPUT: "Ana"
// Expected: Ana / Ben / Cara (CC) / Dan (one per line)
function displayName(user: User): string {
  if (user.nickname != undefined) {
    return user.name + "(" + user.nickname + ")";
  }
  return user.name;
}
for(const user of users)
{
   console.log( displayName(user))
}

// ======== OPTIONAL: CHALLENGE 3: Make a user (README §5) ========
// 1. Write makeUser(id: number, name: string): User: email is the name in lower case + "@corp.com",
//    active is true, no phone.
// 2. Add makeUser(5, "Eve") to users.
// 3. Print Eve's formatUser line, then "Users: <count>".
// Expected: #5 Eve <eve@corp.com> no phone / Users: 5

// ======== OPTIONAL: CHALLENGE 4: Deactivate (README §7) ========
// Use users as it is after Challenge 3.
// 1. Write deactivate(list: User[], id: number): boolean: sets active to false for that user and
//    returns true, or returns false if there is no such user.
// 2. Print "Deactivated 1: <result>" and "Deactivated 9: <result>".
// 3. Print "Active now: <count> (<names of active users joined by ", ">)".
// Expected: Deactivated 1: true / Deactivated 9: false / Active now: 3 (Ben, Dan, Eve)
