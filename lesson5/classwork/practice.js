// Problem 1
// Count how many times "Alex" appears in the list.

let names = ["Liam", "Alex", "Sophie", "Alex", "Mia"];
console.log(names);

let counter = 0;
for (let i = 0; i < names.length; i++){
    let item = names[i];
    if(item == "Alex") {
        counter++;
    }
}
console.log(counter, "Alex names found");


// Problem 2
// Search for "elephant" in the list and print if it's found.

let animals = ["zebra", "giraffe", "lion", "tiger"];
console.log(animals);

let found = false;
for (let i = 0; i < animals.length; i++){
    if (animals[i] == "elephant"){
        found = true;
        break;
    }
}

if(found) {
    console.log("Elephant is in the list");
}
else{
    console.log("Elephant is not in the list");
}


// Problem 3
// Find and print the sum of all the numbers greater than 25 in the list.

let numbers = [10, 32, 27, 8, 50];
let total = 0;
for (let i = 0; i < numbers.length; i++){
    let item = numbers[i];
    if (item > 25) {
        total += item;
    }
}
console.log("The sum of numbers > 25 is:", total);

// Problem 4
// Find and print the biggest number in the list.

numbers = [12, 7, 33, 5];
let biggest = numbers[0];
for (let i = 0; i < numbers.length; i++){
    let item = numbers[i];
    if(item > biggest) {
        biggest = item;
    }
}
console.log("The biggest number is:", biggest);

// Problem 5
// Count how many even numbers are in the list.

numbers = [4, 9, 12, 15, 22, 31];
counter = 0;
for (let i =0; i < numbers.length; i++){
    let item = numbers[i];
    if( item % 2 == 0){
        counter++;
    }
}
console.log(counter, "even numbers");