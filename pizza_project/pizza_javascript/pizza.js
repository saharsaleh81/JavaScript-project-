// Calculate the total pizza price

document.getElementById("order").addEventListener("click", function() {

    // Get the selected pizza size
    let size = document.getElementById("size");
    let total = Number(size.value);

    // Get selected toppings
    let toppings = document.querySelectorAll(".topping:checked");

    // Add $2 for each topping
    toppings.forEach(function(topping) {
        total += Number(topping.value);
    });

    // Display the total price
    document.getElementById("total").textContent =
        "Total: $" + total.toFixed(2);

});