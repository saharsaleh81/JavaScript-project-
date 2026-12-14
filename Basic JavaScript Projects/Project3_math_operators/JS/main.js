// This function performs an addition operation
function addition_Function() {

    // Add two numbers
    var addition = 5 + 10;

    // Display the result on the webpage
    document.getElementById("Math").innerHTML = addition;
}
// This function performs a subtraction operation
function subtraction_Function() {

    // Subtract two numbers
    var subtraction = 20 - 5;

    // Display the result on the webpage
    document.getElementById("Subtraction").innerHTML = subtraction;
}
// Multiplication function
function multiplication_Function() {
    var multiplication = 5 * 10;
    document.getElementById("Multiplication").i
        nnerHTML = multiplication;
}
// Division function
function division_Function() {
    var division = 20 / 5;
    document.getElementById("Division").innerHTML = division;
}
// Negation operator function
function negation_Function() {
    var number = 10;
    var result = -number;

    document.getElementById("Negation").innerHTML = result;
}
// Increment function
function increment_Function() {
    var increment = 10;
    increment++;
    document.getElementById("Increment").innerHTML = increment;
}

// Decrement function
function decrement_Function() {
    var decrement = 10;
    decrement--;
    document.getElementById("Decrement").innerHTML = decrement;
}
// Math.random function
function random_Function() {
    var random = Math.random();
    document.getElementById("Random").innerHTML = random;
}
// Math Object Challenge
function math_Function() {
    var result = Math.sqrt(64);
    document.getElementById("MathObject").innerHTML = result;
}
// Modulus function
function modulus_Function() {
    var result = 10 % 3;
    document.getElementById("Modulus").innerHTML = result;
}
