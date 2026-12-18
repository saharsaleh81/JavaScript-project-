function Call_Loop() {
    let Digit = "";
    let X = 1;

    while (X < 11) {
        Digit += X + "<br>";
        X++;
    }

    document.getElementById("Loop").innerHTML = Digit;
}
