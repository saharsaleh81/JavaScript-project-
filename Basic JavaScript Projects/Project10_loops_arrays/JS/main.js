function Call_Loop() {
    let Digit = "";
    let X = 1;

    while (X < 11) {
        Digit += X + "<br>";
        X++;
    }

    document.getElementById("Loop").innerHTML = Digit;
}
function Show_Array() {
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
