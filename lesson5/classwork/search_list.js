let fruit = ["apple", "banana", "apple"];

if (fruit.includes("apple")){
    console.log("Found apple at", fruit.indexOf("apple"));
}
else{
    console.log("No apples in the array");
}

console.log("Our algorithm");

let found = false;
let index = -1;
for (let i = 0; i < fruit.length; i++){
    if(fruit[i] === "apple"){
        found = true;
        index = i;
        break; // end the loop early
    }
}

if (found === true){
    console.log("Found apple at", index);
}
else{
    console.log("No apples in the array");
}