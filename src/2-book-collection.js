const bookInventory = {
  "The Bluest Eye": 3,
  "Beloved": 5,
  "Homegoing": 2,
  "The Vanishing Half": 4,
  "Between the World and Me": 1
};

// Part A: Use Object.keys() and a for loop to print each book and its availability in this format:
// "The Bluest Eye: 3 copies available"
// "Beloved: 5 copies available"
// etc...

const availability = () => {
  const list = Object.keys(bookInventory);

  for (let i = 0; i < list.length; i++) {

    const title = list[i];
    const value = bookInventory[title];
    console.log(`${title}: ${value} copies available`)
  }
}
availability();

// Part B: Calculate and log the total number of books across all titles (should be 15)
// Hint: You'll need a variable to keep track of the running total as you loop through the keys
const bookList = () => {

  const list = Object.keys(bookInventory);
  let num = 0
  let value;

  const start = list.forEach(book => {
    value = bookInventory[book];
    num += value
  });
  return `There are a total of ${num} books`
}
console.log(bookList());