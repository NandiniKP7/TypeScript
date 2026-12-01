# Day 37: Notification Dispatcher: Project Walkthrough

> **Open this only after you have tried the project yourself** (see `exercises.md`), or if you are stuck for more than 15 minutes. It builds the project step by step.

## Today's project
A dispatcher that sends messages through a list of handlers:

```
EMAIL: Order shipped
SMS: Order shipped
LOG: Order shipped
EMAIL: Payment received
SMS: Payment received
LOG: Payment received
Messages sent: 6
Urgent only:
PAGER: Server down
Messages sent: 7
```

## What you'll learn
- Arrow functions in `const`s
- `void` return types
- A callback type that returns `void`
- Calling a list of callbacks

## Before you start
Create `day37.ts`. Run with `npx tsx day37.ts`.

## Build it, step by step

### Step 1: The handler type and a counter
**Type this:**
```ts
type Handler = (message: string) => void;

let sent = 0;
```
**Why:** a handler takes the message text and returns nothing. `sent` is an outside variable that every handler will update.

### Step 2: The email handler
**Type this:**
```ts
const emailHandler: Handler = (message) => {
  console.log("EMAIL: " + message);
  sent++;
};
```
**Why:** an arrow with a block body and no `return`. TypeScript knows `message` is a string because of `Handler`.

### Step 3: The other handlers
**Type this:**
```ts
const smsHandler: Handler = (message) => {
  console.log("SMS: " + message);
  sent++;
};

const logHandler: Handler = (message) => {
  console.log("LOG: " + message);
  sent++;
};

const pagerHandler: Handler = (message) => {
  console.log("PAGER: " + message);
  sent++;
};
```
**Why:** same shape, different text. All four follow the `Handler` contract.

### Step 4: `dispatch`
**Type this below the handlers (arrow functions must exist before they are used):**
```ts
function dispatch(message: string, handlers: Handler[]): void {
  for (const handler of handlers) {
    handler(message);
  }
}

dispatch("Order shipped", [emailHandler, smsHandler, logHandler]);
```
**You should see:**
```
EMAIL: Order shipped
SMS: Order shipped
LOG: Order shipped
```
**Why:** `dispatch` returns nothing, so its return type is `void`. It calls every handler with the same message.

### Step 5: `dispatchAll`
**Replace the `dispatch(...)` call with this:**
```ts
function dispatchAll(messages: string[], handlers: Handler[]): void {
  for (const message of messages) {
    dispatch(message, handlers);
  }
}

dispatchAll(["Order shipped", "Payment received"], [emailHandler, smsHandler, logHandler]);
console.log("Messages sent:", sent);
```
**You should see:** six lines, then `Messages sent: 6`
**Why:** a loop that calls the loop in `dispatch`. Two messages times three handlers is six sends.

### Step 6: The urgent message
**Type this:**
```ts
console.log("Urgent only:");
dispatch("Server down", [pagerHandler]);
console.log("Messages sent:", sent);
```
**You should see:**
```
Urgent only:
PAGER: Server down
Messages sent: 7
```
**Why:** the same `dispatch`, a different list of handlers. The counter keeps its value from before, so it goes from 6 to 7.

## Check yourself
Ten lines of output matching the top of this page.

## Recap
- Arrow functions can be stored in `const`s, and must be defined before use.
- `void` marks a function that returns nothing.
- `type Handler = (message: string) => void` describes a callback that only acts.
- A list of callbacks can be run with a loop.

## If something breaks
- **`ReferenceError: Cannot access ... before initialization`:** you called a handler or arrow function above the line that defines it. Move the definitions up.
- **TS2322 about `void`:** a `void` function has a `return` with a value. Remove the value.
- **Counter shows 0:** check that each handler contains `sent++`.
