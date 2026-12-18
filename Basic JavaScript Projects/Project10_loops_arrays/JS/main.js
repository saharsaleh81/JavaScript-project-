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
