// Countdown timer
function countdown() {
    let seconds = Number(document.getElementById("seconds").value);
    let timer = document.getElementById("timer");

    function tick() {
        timer.innerHTML = seconds;

        if (seconds > 0) {
            seconds--;
            setTimeout(tick, 1000);
        } else {
            timer.innerHTML = "Time is up!";
        }
    }

    tick();
}
