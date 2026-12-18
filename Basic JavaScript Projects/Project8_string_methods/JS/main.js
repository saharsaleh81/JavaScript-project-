// concat() - Join strings
function concatMethod() {
    let firstName = "Sarah";
    let greeting = "Hello, ";
    let message = greeting.concat(firstName, "! Welcome!");

    document.getElementById("result").innerHTML = message;
}

// slice() - Extract part of a string
function sliceMethod() {
    let sentence = "Welcome to JavaScript!";
    let slicedText = sentence.slice(11, 21);

    document.getElementById("sliceResult").innerHTML = slicedText;
}

// toString() - Convert number to string
function numberMethod() {
    let number = 123;
    let text = number.toString();

    document.getElementById("numberResult").innerHTML = text;
}

// toPrecision() - Format a number
function precisionMethod() {
    let myNumber = 123.456789;
    let preciseNumber = myNumber.toPrecision(4);

    document.getElementById("precisionResult").innerHTML = preciseNumber;
}

// Call all four functions
concatMethod();
sliceMethod();
numberMethod();
precisionMethod();
