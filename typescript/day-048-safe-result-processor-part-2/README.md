# Day 48: `object`, `{}` and `Object`
## Core Types — Part 2

**Reading time:** 8–10 minutes  
**Today's goal:** Understand what TypeScript knows about a value when you declare it as `object`, `{}`, or `Object`, and learn when to use each.

---

## 1. Start with a practical problem

Imagine a function that receives a value:

```ts
function inspect(value: object): void {
  console.log(value);
}

inspect({ name: "Ana" });
inspect([10, 20, 30]);
inspect(5); // Error
```

Why does the last call fail?

Because lowercase `object` accepts non-primitive values:
- Plain objects
- Arrays
- Functions

It rejects primitive values:
- Strings
- Numbers
- Booleans
- `null`
- `undefined`

**Mental model:** `object` tells TypeScript that a value is an object-like value, not a primitive.

But there is a problem.

---

## 2. `object` does not tell you what is inside

Consider:

```ts
function printName(user: object): void {
  console.log(user.name); // Error
}
```

We know we passed an object containing `name`, but TypeScript does not know that.

The type `object` only describes the category. It does not describe the properties.

### The better solution: describe the shape

```ts
type User = {
  name: string;
  age: number;
};

function printName(user: User): void {
  console.log(user.name);
}

const ana: User = {
  name: "Ana",
  age: 30
};

printName(ana);
```

Now TypeScript knows:
- `name` exists and is a string.
- `age` exists and is a number.

**Remember:** When you know the structure of an object, use a specific type instead of plain `object`.

---

## 3. What if you receive an object but don't know its properties?

Sometimes you receive an object from an external source, and you don't know its exact structure.

You can check whether a property exists using `in`.

```ts
function inspectUser(value: object): void {
  if ("name" in value) {
    console.log(value.name);
  }
}

inspectUser({ name: "Ana" });
inspectUser({ age: 30 });
```

TypeScript narrows the type after the `in` check.

This is useful when working with objects whose structure isn't known in advance.

However, if the value itself could be a number, string, or `null`, use `unknown` instead of `object`.

---

## 4. `unknown` versus `object`

These types solve different problems.

```ts
function inspect(value: unknown): void {
  if (typeof value === "object" && value !== null) {
    console.log("Received an object");
  }
}
```

`unknown` accepts any value, but you must check it before using it.

`object` accepts only non-primitive values.

| Value | `unknown` | `object` |
|---|---|---|
| `25` | Yes | No |
| `"hello"` | Yes | No |
| `true` | Yes | No |
| `{ name: "Ana" }` | Yes | Yes |
| `[1, 2]` | Yes | Yes |
| `null` | Yes | No |
| `undefined` | Yes | No |

**Practical rule:**
- Use `unknown` when you don't know what kind of value you will receive.
- Use `object` when you specifically want a non-primitive value.
- Use a named type when you know the object's structure.

---

## 5. What does `{}` mean as a type?

This is where TypeScript can be confusing.

An empty object type `{}` does NOT mean an object with no properties.

Under strict null checking, it means any value except `null` and `undefined`.

```ts
const a: {} = 25;
const b: {} = "hello";
const c: {} = { name: "Ana" };

const d: {} = null; // Error
```

But `{}` doesn't tell TypeScript what properties are available.

```ts
const user: {} = { name: "Ana" };

console.log(user.name); // Error
```

You cannot access `name` because the type doesn't describe that property.

**Practical rule:** Avoid `{}` as a parameter or variable type. Use a specific type or `unknown` instead.

---

## 6. What is `Object` with a capital O?

`Object` is another broad type.

It accepts primitive values as well as objects, but excludes `null` and `undefined` under strict null checking.

```ts
const a: Object = 25;
const b: Object = "hello";
const c: Object = { name: "Ana" };
```

It is rarely useful when writing application code.

Do not confuse:

```ts
object  // Non-primitive values only
Object  // Also accepts primitive values
{}      // Anything except null and undefined
```

**Avoid `Object` and `{}` as general-purpose types.**

---

## 7. How do these types fit together?

Use this decision guide:

| Your situation | Choose |
|---|---|
| You know the object's properties | Named type |
| You receive an unknown value | `unknown` |
| You only want non-primitive values | `object` |
| You want to avoid specifying a type | Don't use `{}` or `Object` as a workaround |

Example:

```ts
type Employee = {
  name: string;
  salary: number;
};

function printSalary(employee: Employee): void {
  console.log(employee.salary);
}
```

This is much more useful than declaring an employee as just `object`.

---

## 8. Quick knowledge check

Before moving to the exercises, make sure you can answer these:

1. Why does `user.name` fail when `user` has the type `object`?
2. What is the difference between `object` and `unknown`?
3. Does `{}` mean an empty object?
4. Why should you avoid using `Object`?
5. When should you create a named type instead of using `object`?

### Today's takeaway

The most important lesson is not memorizing three similar-looking types.

It is understanding that **TypeScript needs to know what operations are safe on a value.**

- `object` tells you the value is non-primitive.
- `unknown` tells you nothing until you check.
- A named type tells you the actual structure and available properties.

**Next:** Apply these distinctions in the Safe Result Processor project.