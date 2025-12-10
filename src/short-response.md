# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Read the following code:

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

Part A: What will be logged to the console? Why?

Part B: How would you modify the code so that reassigning `playlist2.songCount` does NOT affect `playlist1`.songCount? Write the corrected code below your response (we've provided the broken code again for you to fix).

### Response 1

When `playlist.songCount` is logged to the **console**, it will log **15** because since `playlist2` is **equal** to `playlist1`, the two objects share the same **property**. To make playlist2 a true copy of playlist1, you’ll need to make a shallow clone using a **Spread Operator**.

**Corrected Code:**


```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = { ...playlist1 }; // Make a copy that isn’t connected to the original object
playlist2.songCount = 15;
console.log(playlist1.songCount); // Printed 10

```


---

## Prompt 2

```js
const students = [
  { name: "Maya", grade: 92, passed: true },
  { name: "Jamal", grade: 78, passed: true },
  { name: "Destiny", grade: 88, passed: true },
  { name: "Marcus", grade: 95, passed: true }
];
```

For each task below, identify which array method (forEach, filter, map, find, or reduce) you would use.

1. You need to get an array containing only students who scored above 85.
2. You need to find the student named "Destiny" and update their grade to 90.
3. You need to calculate the average grade of all students.
4. You need to create an array of strings in the format: "Maya: 92"

### Response 2

1. For this task, I’ll use the `filter()` method to only take students who scored above **85**.

2. I’ll use the `find()` method to find the students by name, and once I have that student, I’ll update their **grade**. 

3. To get the **average** grade of all students, I’ll use the `reduce()` method.

4. I’ll use the `forEach()` method to get all student names and grades to make an **array of strings**.

---

## Prompt 3

We should expect that the code below prints the array `[ 'A', 'B', 'C', 'D' ]` but an error is thrown when the third line of code is executed.

Explain why this error occurs, how to fix it, and provide a suggestion for how to avoid this error in the future.

```js
const letters = ['a', 'b', 'c', 'd'];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(capitalize());
// Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')

console.log(upperCaseLetters);
```

### Response 3

The error occurs because the array method the value **upperCaseLetters** uses cannot use `capitalize()`, since `map()` doesn’t have a **parameter** to use the function with. To fix the error, you need to add an **arrow function** with a parameter that allows me to use the capitalize function.

### Example: 

```js
const letters = ['a', 'b', 'c', 'd'];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(letter => { 
  return capitalize(letter) 
});

console.log(upperCaseLetters);

```

---

## Prompt 4

Given this code:

```js
const orders = [
  { id: 1, total: 45 },
  { id: 2, total: 23 },
  { id: 3, total: 67 }
];

const grandTotal = orders.reduce((sum, order) => {
  return sum + order.total;
}, 0);
```

- Part A: What will `grandTotal` equal after this code runs?
- Part B: Explain what the `0` at the end of the reduce method does. Why is it important?
- Part C: Walk through what happens in the FIRST iteration of reduce:
    - What is the value of sum?
    - What is the value of order?
    - What gets returned?

### Response 4

A: When the value **grandTotal** is log, it will equal **135**.

B: The zero at the end of the reduce method is the **initial number value** that the value **sum** starts at in the **expression**. It is important because without an initial value to start with the first **element** in the array, which is an object, this would log something that is not a number.

C: In the **first** iteration of the reduce method, the value of sum is equal to the initial value, which is 0. The value of `order.total` is 45, and 0 + 45 would return the value of sum as **45**.
