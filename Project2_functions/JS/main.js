// This function displays a welcome message
function myFunction() {

    // Create two string variables
    var sentence1 = "Hello, ";
    var sentence2 = "welcome to my website!";

    // Combine the strings using +=
    sentence1 += sentence2;

    // Display the result on the webpage
    document.getElementById("message").innerHTML = sentence1;
}
