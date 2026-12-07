let nums = [7, 43, 4, 15, 21];
console.log(nums);

console.log("The biggest item:", Math.max(...nums));
console.log("The smallest item:", Math.min(...nums));

console.log("Our algorithm");

let biggest = nums[0];

for(let i = 0; i < nums.length; i++){
    if (nums[i] > biggest) {
        biggest = nums[i];
    }
}

console.log("The biggest item:", biggest);

let smallest = nums[0];

for(let i = 0; i < nums.length; i++){
    if (nums[i] < smallest) {
        smallest = nums[i];
    }
}

console.log("The smallest item:", smallest);