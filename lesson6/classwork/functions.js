function make_greeting() {
    let greeting = "Hello World";
    return greeting;
}

function build_face() {
    let face = "(•‿•)";
    return face;
}

let message = make_greeting();
let person = build_face();

console.log(message);
console.log(person);

function personalized_greeting(name){
    let = greeting = "Hello, " + name + "!";
    return greeting;
}

console.log(personalized_greeting("Alice"));

function rectangle_area(length, width) {
    let area = length * width;
    return area;
}

console.log("The area of a 5x3 rectangle is:", rectangle_area(5, 3));