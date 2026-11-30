let colors = ["red", "green", "blue", "yellow"];  // Create an array
 
console.log(colors);  // Print the entire array
 
// Arrays are 0 indexed
console.log("First color:", colors[0]);  // Access items in an array by index
console.log("Second color:", colors[1]);
console.log("Third color:", colors[2]);
console.log("Fourth color:", colors[3]);
 
// Out-of-range array access returns undefined (not an error).
// console.log(colors[10])
 
//You can edit the item in a list by index like a variable
colors[0] = "maroon";
console.log("After edit:", colors);

colors.push("orange");  // Adds an item to the end of the array
console.log("After append:", colors);
 
colors.splice(2, 0, "purple");  // Insert an item at a specific index
console.log("After insert at index 2:", colors);
 
let popped_color = colors.pop();  // Remove and return the last item
console.log("Popped color:", popped_color);
console.log("After pop:", colors);
 
let popped_color_at_index = colors.splice(2, 1)[0];  // Remove item at index 1
console.log("Popped color at index 2:", popped_color_at_index);
console.log("After pop at index 2:", colors);
 
let index_of_blue = colors.indexOf("blue");  // Find the index of an item
console.log("Index of 'blue':", index_of_blue);

// indexOf returns -1 when an item is not found.
// colors.indexOf("pink")

colors.splice(colors.indexOf("green"), 1);  // Remove the first occurrence of an item
console.log("After removing 'green':", colors);
 
// If the item is missing, indexOf returns -1.
// colors.splice(colors.indexOf("pink"), 1) would remove the last item.
 
colors.push("blue");
console.log("After append:", colors);
let blue_count = colors.filter((color) => color === "blue").length;  // Count how many times an item appears
console.log("Count of 'blue':", blue_count);
 
colors.sort();  // Sort the array in alphabetical order
console.log("After sort:", colors);
 
colors.reverse();  // Reverse the order of the array
console.log("After reverse:", colors);