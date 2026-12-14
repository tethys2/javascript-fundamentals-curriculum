let i = 1;
while (i < 5) {
    console.log("Hello!");
    i = i + 1;
}

/* Unexpected behavior: infinite loop
i = 1;
while (i < 5) {
    console.log("Hello!");
}*/

let j = 1;
while (j < 5) {
    console.log(j);
    j = j + 1;
}