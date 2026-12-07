let numbers = [5, -8, 35, -3, 6, 2];
console.log(numbers);

let total = numbers.reduce((acc, n) => acc + n, 0);
console.log("The sum is:", total);

console.log("Our algorithm");

total = 0;
for (let i = 0; i < numbers.length; i++){
  total += numbers[i];
}
console.log("The sum is:", total);

total = 0;
for(let i = 0; i < numbers.length; i++){
  if (numbers[i] > 0){
    total += numbers[i];
  }
}
console.log("The sum of the only positive numbers is:", total);