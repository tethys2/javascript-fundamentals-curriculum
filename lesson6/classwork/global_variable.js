let pet = "cat";

function show_pet() {
    console.log("The pet is", pet);
}

show_pet();

function adopt_dog() {
    let pet = "dog";
    console.log("Local pet is", pet);
}

adopt_dog();

function adopt_parrot() {
    pet = "parrot";
}

adopt_parrot();
show_pet();