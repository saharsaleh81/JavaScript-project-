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
// Method Assignment
function showTime() {
    let hour = new Date().getHours();

    if (hour < 12) {
        document.getElementById("message").innerHTML =
            "Good Morning!";
    } else {
        document.getElementById("message").innerHTML =
            "Good Afternoon!";
    }
}
// If Statement Assignment
let age = 20;

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are under 18.");
}
// Else Assignment
function checkAge() {
    let age = document.getElementById("ageInput").value;

    if (age >= 18) {
        document.getElementById("result").innerHTML = "You are an adult!";
    } else {
        document.getElementById("result").innerHTML = "You are under 18!";
    }
}
