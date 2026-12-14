// Problem 1
// Write a function that returns the number 42 and print the result.
function get_number() {
    return 42;
}

console.log("The number is:", get_number());

// Problem 2
// Write a function that takes two numbers and returns their sum.

function add_nums(x, y){
    return x + y;
}

console.log("Sum is:", add_nums(12,8));

// Problem 3
// Create a global counter starting at 0.
// Write a function that increases it by 1 and prints it.

let counter = 0;
function increase_counter(){
    counter++;
    console.log("Counter is now", counter);
}
increase_counter();
increase_counter();

// Problem 4
// Use a while loop to print the word "JavaScript" 4 times.

let i = 0;
while (i < 4) {
    console.log("JavaScript");
    i++;
}

// Problem 5
// Create a list of your three favorite animals.
// Use a while loop to print each animal with the text "is awesome!" after it.

let animals = ["dog", "panda", "otter"];
i = 0;
while (i  < animals.length){
    console.log(animals[i], "is awesome");
    i++;
}