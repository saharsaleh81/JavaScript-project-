// Global variable
let globalNumber = 10;

// Function with a local variable
function myFunction() {
    let localNumber = 5;

    console.log(globalNumber);
    console.log(localNumber);
}

myFunction();

// Function with an intentional error
function errorFunction() {
    let number1 = 10;
    let number2 = 20;

    console.log(number1 + number2);
}

errorFunction();
