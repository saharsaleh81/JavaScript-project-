// This project demonstrates JavaScript loops, arrays, and objects.
// The while loop displays numbers from 1 to 10.
// The array stores and displays a list of fruits.
// The object stores student information and uses a method.
// The for loops demonstrate break and continue statements.
function Call_Loop() {
    let Digit = "";
    let X = 1;

    while (X < 11) {
        Digit += X + "<br>";
        X++;
    }

    document.getElementById("Loop").innerHTML = Digit;
}
// This function displays the fruits stored in an array.
function Show_Array(){
    let fruits = ["Apple", "Banana", "Orange"];

    document.getElementById("Array").innerHTML = fruits.join(", ");
}
const person = {
    name: "Sara",
    age: 25
};
function constant_function() {
    document.getElementById("Constant").innerHTML =
        person.name + " is " + person.age +
        " years old and lives in " + person.city;
}
person.age = 26;
person.city = "Toronto";
// Create a student object with properties and a method.
let student = {
    name: "Sara",
    age: 26,
    city: "Toronto",
    showInfo: function() {
        return this.name + " is " + this.age +
        " years old and lives in " + this.city;
    }
};

function Show_Object() {
    document.getElementById("Object").innerHTML =
        student.showInfo();
}
function Break_Example() {
    let result = "";

    for (let i = 1; i <= 10; i++) {
        if (i === 6) {
            break;
        }
        result += i + "<br>";
    }

    document.getElementById("Break").innerHTML = result;
}

function Continue_Example() {
    let result = "";

    for (let i = 1; i <= 10; i++) {
        if (i === 6) {
            continue;
        }
        result += i + "<br>";
    }

    document.getElementById("Continue").innerHTML = result;
}
function Break_Example() {
    let result = "";

    for (let i = 1; i <= 10; i++) {
        if (i === 6) {
            break;
        }
        result += i + "<br>";
    }

    document.getElementById("Break").innerHTML = result;
}

function Continue_Example() {
    let result = "";

    for (let i = 1; i <= 10; i++) {
        if (i === 6) {
            continue;
        }
        result += i + "<br>";
    }

    document.getElementById("Continue").innerHTML = result;
}
