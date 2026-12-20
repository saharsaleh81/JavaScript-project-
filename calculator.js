// This code creates a calculator that performs basic math operations.
const calculator = document.querySelector(".calculator");
const screen = document.querySelector(".calculator-screen");
// Store the numbers and operator used in calculations.
let firstNumber = "";
let operator = "";
let secondNumber = "";
let waitingForSecondNumber = false;
// Listen for button clicks on the calculator.
calculator.addEventListener("click", function(event) {
    const button = event.target;

    if (!button.matches("button")) return;

    const value = button.value;
// Clear all values when the AC button is clicked.
    if (button.classList.contains("all-clear")) {
        firstNumber = "";
        secondNumber = "";
        operator = "";
        waitingForSecondNumber = false;
        screen.value = "0";
        return;
    }
// Calculate and display the result when equals is clicked.
    if (button.classList.contains("equal-sign")) {
        if (operator === "" || secondNumber === "") return;

        const num1 = parseFloat(firstNumber);
        const num2 = parseFloat(secondNumber);
        let result;
// Perform addition, subtraction, multiplication, or division.
        switch (operator) {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                result = num2 === 0 ? "Error" : num1 / num2;
                break;
        }

        screen.value = String(result);
        firstNumber = String(result);
        secondNumber = "";
        operator = "";
        waitingForSecondNumber = false;
        return;
    }
// Save the selected math operator.
    if (button.classList.contains("operator")) {
        if (firstNumber === "") return;

      operator = value;
      waitingForSecondNumber = true;
      return;  
    }
// Prevent entering more than one decimal point.
    if (value === "." && screen.value.includes(".") &&
        !waitingForSecondNumber) return;

    if (waitingForSecondNumber) {
        screen.value = value === "." ? "0." : value;
        secondNumber = screen.value;
        waitingForSecondNumber = false;
    } else {
        screen.value = screen.value === "0" && value !== "."
            ? value
            : screen.value + value;

        if (operator === "") {
            firstNumber = screen.value;
        } else {
            secondNumber = screen.value;
        }
    }
});