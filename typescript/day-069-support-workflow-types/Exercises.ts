// day69.ts   Run: npx tsx day69.ts   Check: npx tsc --noEmit --strict day69.ts
// Order: Project 1-5, Challenge 1, Challenge 2. Challenges 3-4 are optional.

// ======== PROJECT: Support workflow types ========
// 1. Write these nine types at the top of the file (nothing to print):
 type  TicketId       = number
 type   Priority       = "low"| "medium" | "high"
  type  Reference      = string |number
  type  TimeWindow     = [number ,number]
//  type  Reporter       = interface: name (text), email (text)
interface Reporter{
    name:string,
    email:string
}
//    Agent          = interface that extends Reporter and adds team (text)
interface Agent extends Reporter{
    team:string
}
//    Ticket         = id (TicketId), title (text), priority (Priority), reporter (Reporter)
type Ticket={
    id:TicketId,
    title:string,
    priority:Priority,
    reporter:Reporter
}
//    AssignedTicket = a Ticket plus agent (Agent), joined with &
type AssignedTicket=Ticket &{agent:Agent} 
    
//    TicketPrinter  = a function type: takes a Ticket, returns text
type TicketPrinter=(ticket:Ticket)=>string

// DATA: uncomment after step 1
const tickets: Ticket[] = [
  { id: 1, title: "Login fails", priority: "high", reporter: { name: "Ana", email: "ana@mail.com" } },
  { id: 2, title: "Typo on page", priority: "low", reporter: { name: "Ben", email: "ben@mail.com" } },
  { id: 3, title: "Slow search", priority: "medium", reporter: { name: "Cara", email: "cara@mail.com" } },
];

// 2. Write a function shortLine of type TicketPrinter, then loop over tickets and print each result.
//    Text: #<id> [<priority>] <title> - <reporter name>
//      INPUT: ticket 1     OUTPUT: "#1 [high] Login fails - Ana"
const display:TicketPrinter=(d)=>"#" +d.id +" ["+d.priority+"] "+d.title +"-"+d.reporter.name

for(const ticket of tickets)
{
   console.log(display(ticket))
}
// 3. Write a function refText(ref: Reference) that returns text, then print both calls below.
//      INPUT: 2            OUTPUT: "ticket number 2"
//      INPUT: "T-3"        OUTPUT: "ticket code T-3"
function refText(ref:Reference):string
{
    if(typeof ref ==="number")
    {
    return "ticket number "+ref
    }
   return "ticket code "+ref
}

// 4. Plain lines, no function and no loop:
//    a. Make agent (type Agent): name "Dan", email "dan@help.com", team "Support".
//    b. Make one AssignedTicket from the first ticket and agent.
//    c. Print: <title> is handled by <agent name> (<team>)
//      OUTPUT: "Login fails is handled by Dan (Support)"
const newagent:Agent={
    name:'Dan',
    email:"dan@help.com",
    team:'Support'
}
const asst:AssignedTicket={...tickets[0], agent:newagent}
console.log(asst.title+"is handled by"+asst.agent.name)

// 5. Make businessHours (type TimeWindow) with the values 9 and 17.
//    Write a function isOpen(hour: number, window: TimeWindow) that returns true or false.
//    The first hour counts as open. The last hour counts as closed.
//      INPUT: 10, [9, 17]  OUTPUT: true
//      INPUT: 17, [9, 17]  OUTPUT: false
//      INPUT: 18, [9, 17]  OUTPUT: false
//    Print "Open at 10: <result>" and "Open at 18: <result>".
const Bh:TimeWindow=[9,17]
function isOpen(hour:number, window:TimeWindow):boolean
{
    if(hour>=window[0] && hour<window[1])
    {
        return true
    }
    return false
}
// Expected:
// #1 [high] Login fails - Ana
// #2 [low] Typo on page - Ben
// #3 [medium] Slow search - Cara
// ticket number 2
// ticket code T-3
// Login fails is handled by Dan (Support)
// Open at 10: true
// Open at 18: false

// ======== CHALLENGE 1: Tickets by priority ========
// Uses: tickets (1 Login fails/high, 2 Typo on page/low, 3 Slow search/medium), Ticket, Priority.
// 1. Write a function byPriority(list: Ticket[], p: Priority) that returns the tickets with that priority.
//      INPUT: tickets, "high"   OUTPUT: a list with only "Login fails"
//      INPUT: tickets, "low"    OUTPUT: a list with only "Typo on page"

// 2. Make a Priority[] list in this order: high, medium, low.
// 3. Loop over that list and print: <priority>: <titles joined by ", ">
// Expected:
// high: Login fails
// medium: Slow search
// low: Typo on page

// ======== CHALLENGE 2: Ticket status ========
// Uses: tickets (1 Login fails, 2 Typo on page, 3 Slow search), Ticket.
// 1. Write type Status: only "open" or "closed".
// 2. Write type StatusTicket: a Ticket plus status (Status).
// 3. Write a function withStatus(t: Ticket, status: Status) that returns a StatusTicket:
//    a copy of the ticket with the status added.
//      INPUT: ticket 1, "open"   OUTPUT: ticket 1 with status "open"
// 4. Make a StatusTicket[] list: ticket 1 open, ticket 2 closed, ticket 3 open.
// 5. Loop over it and print: #<id> <title>: <status>
// Expected:
// #1 Login fails: open
// #2 Typo on page: closed
// #3 Slow search: open

// ======== OPTIONAL STRETCH: CHALLENGE 3: A second printer ========
// Uses: tickets (with reporter name and email), Ticket, TicketPrinter (Ticket in, text out).
// 1. Write a function longLine of type TicketPrinter.
//    Text: Ticket <id>: <title> (<priority>) reported by <reporter name> <<email>>
// 2. Write a function printAll(list: Ticket[], printer: TicketPrinter) that returns nothing
//    and prints one line per ticket, using the printer it was given.
// 3. Call printAll with tickets and longLine.
// Expected:
// Ticket 1: Login fails (high) reported by Ana <ana@mail.com>
// Ticket 2: Typo on page (low) reported by Ben <ben@mail.com>
// Ticket 3: Slow search (medium) reported by Cara <cara@mail.com>

// ======== OPTIONAL STRETCH: CHALLENGE 4: Who is on duty ========
// Uses: TimeWindow (two numbers), isOpen (first hour open, last hour closed).
// 1. Write type Shift: a tuple of a name (text) and a TimeWindow.
// 2. Make shifts (Shift[]): Dan 9 to 13, Eve 13 to 17.
// 3. Write a function onDuty(hour: number, list: Shift[]) that returns the name of the
//    person working at that hour, or "nobody".
//      INPUT: 10   OUTPUT: "Dan"
//      INPUT: 13   OUTPUT: "Eve"
//      INPUT: 18   OUTPUT: "nobody"
// 4. Print "At <hour>: <name>" for the hours 10, 14 and 18.
// Expected:
// At 10: Dan
// At 14: Eve
// At 18: nobody