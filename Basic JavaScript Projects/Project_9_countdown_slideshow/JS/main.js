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

// Slideshow images
let images = [
  "https://picsum.photos/id/10/400/250",
  "https://picsum.photos/id/20/400/250",
  "https://picsum.photos/id/30/400/250"
];

// Start with the first image
let currentSlide = 0;

// Show the selected image
function showSlide() {
  document.getElementById("slide").src = images[currentSlide];
}

// Go to the next image
function nextSlide() {
  currentSlide++;

  if (currentSlide >= images.length) {
    currentSlide = 0;
  }

  showSlide();
}

// Go to the previous image
function previousSlide() {
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = images.length - 1;
  }

  showSlide();
}
