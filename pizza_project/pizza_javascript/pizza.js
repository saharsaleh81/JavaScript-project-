// Run this code when the Place Order button is clicked
document.getElementById("btnOrder").addEventListener("click", function() {

    // Get the selected pizza size and its price
    let selectedSize = document.querySelector('input[name="size"]:checked');

    let pizzaSize = selectedSize.parentElement.textContent.trim();
    let runningTotal = Number(selectedSize.value);

    // Start the order receipt with the pizza size
    let orderText = pizzaSize + "<br>";

    // Get all selected meat toppings
    let selectedMeats = document.querySelectorAll(".meat:checked");

    // Get all selected vegetable toppings
    let selectedVegetables = document.querySelectorAll(".vegetable:checked");

    // Store all selected toppings in one list
    let toppings = [];

    // Add selected meats to the toppings list
    selectedMeats.forEach(function(meat) {
        toppings.push(meat.value);
    });

    // Add selected vegetables to the toppings list
    selectedVegetables.forEach(function(vegetable) {
        toppings.push(vegetable.value);
    });

    // The first topping is free
    // Each additional topping costs $1
    let toppingTotal = 0;

    if (toppings.length > 1) {
        toppingTotal = toppings.length - 1;
    }

    // Add the toppings price to the pizza price
    runningTotal += toppingTotal;

    // Add selected toppings to the receipt
    if (toppings.length > 0) {
        orderText += "<br>Toppings:<br>";

        toppings.forEach(function(topping) {
            orderText += topping + "<br>";
        });
    } else {
        orderText += "<br>No extra toppings";
    }

    // Display the complete pizza order
    document.getElementById("showText").innerHTML = orderText;

    // Display the final price
    document.getElementById("totalPrice").textContent =
        "$" + runningTotal.toFixed(2);

});
