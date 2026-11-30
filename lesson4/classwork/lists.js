let colors = ["red", "green", "blue", "yellow"];

console.log(colors);

console.log("First color:", colors[0]);
console.log("Second color:", colors[1]);
console.log("Third color:", colors[2]);
console.log("Fourth color:", colors[3]);

// Out of range array access returns undefined
//console.log("Tenth color:", colors[9]);

// You can edit the item in a list by index like a variable
colors[0] = "maroon";
console.log("After edit:", colors);

colors.push("orange");
console.log("After append", colors);

colors.splice(2, 0, "purple");
console.log("After insert at index 2:", colors);

colors.splice(colors.indexOf("green"), 1); // remove the first occurence of an item
console.log("After removing 'green':", colors);

// If the item is missing, indexOf returns -1
// colors.splice(colors.indexOf("pink"), 1); // remove the first occurence of an item
// console.log("After removing 'pink':", colors);

let popped_color = colors.pop();
console.log("Popped color:", popped_color);
console.log("After pop:", colors)

let popped_color_at_index = colors.splice(1, 1)[0];
console.log("Popped color at index 1", popped_color_at_index);
console.log("After pop at index 1:", colors);

let index_of_blue = colors.indexOf("blue");  // Find the index of an item
console.log("Index of 'blue':", index_of_blue);

//let index_of_pink = colors.indexOf("pink");  // Find the index of an item
//console.log("Index of 'pink':", index_of_pink);

colors.push("blue");
console.log("After append", colors);
let blue_count = colors.filter((color) => color == "blue").length;
console.log("count of 'blue':", blue_count);

colors.sort();
console.log("After sort:", colors);

colors.reverse();
console.log("After reverse:", colors);