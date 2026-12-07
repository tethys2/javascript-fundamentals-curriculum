let animals = ["cat", "dog", "cat", "tiger", "lion"];
console.log(animals);

let cat_count = animals.filter((animal) => animal === "cat").length;
console.log("Count of 'cat':", cat_count);

console.log("Our algorithm");

let counter = 0;
for (let i = 0; i < animals.length; i++){
  let item = animals[i];
  if (item === "cat"){
    counter++;
  }
}
console.log(counter, "cats");

let numbers = [14, 1, 50, 4, 20, 12];
counter = 0;
for (let i = 0; i < numbers.length; i++){
  let item = numbers[i];
  if (item > 10){
    counter++;
  }
}
console.log(counter, "numbers above 10");