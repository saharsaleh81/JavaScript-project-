// Using concat() to join strings
let firstName = "Sarah";
let greeting = "Hello, ";
let message = greeting.concat(firstName, "! Welcome!");

document.getElementById("result").innerHTML = message;
// Using slice() to extract part of a string
let sentence = "Welcome to JavaScript!";
let slicedText = sentence.slice(11, 21);

document.getElementById("sliceResult").innerHTML = slicedText;
// Number Methods Assignment
let number = 123;
let text = number.toString();

document.getElementById("numberResult").innerHTML = text;
// toPrecision() Method Assignment
let myNumber = 123.456789;
let preciseNumber = myNumber.toPrecision(4);

document.getElementById("precisionResult").innerHTML = preciseNumber;
