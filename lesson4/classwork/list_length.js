let fruits = ["apple", "banana", "cherry", "date"];

let length = fruits.length;
console.log("Number of fruits:", length);

let last_fruit = fruits[length - 1];
console.log("Last fruit:", last_fruit);

// Out-of-range array access returns undefined
console.log(fruits[length]);