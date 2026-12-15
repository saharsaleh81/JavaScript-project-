// This function creates a JavaScript dictionary
function dictionary_Function() {

    // Create a dictionary with key-value pairs
    var Car = {
        Brand: "Toyota",
        Model: "Corolla",
        Year: 2024,
        Color: "Red"
    };

    // Delete the Brand key from the dictionary
    delete Car.Brand;

    // Display the deleted value on the HTML page
    document.getElementById("Dictionary").innerHTML = Car.Brand;
}
