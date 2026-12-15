// Create a JavaScript dictionary
function dictionary_Function() {

    // Create a dictionary with key-value pairs
    var Car = {
        Brand: "Toyota",
        Model: "Corolla",
        Year: 2024,
        Color: "Red"
    };

    // Delete the Brand key
    delete Car.Brand;

    // Display the dictionary result
    document.getElementById("Dictionary").innerHTML =
        "Model: " + Car.Model +
        "<br>Year: " + Car.Year +
        "<br>Color: " + Car.Color +
        "<br>Deleted Brand: " + Car.Brand;
}
