// Ternary Operator
let age = 20;
let result = (age >= 18) ? "Adult" : "Minor";
console.log(result);

// Another Ternary Operator Example
let number = 10;
let answer = (number > 5) ? "Greater than 5" : "Less than or equal to 5";
console.log(answer);

// Constructor Function
function Person(name, age) {
    this.name = name;
    this.age = age;
}

// Create an object using the constructor
let student = new Person("Sara", 25);

// Display the results
console.log(student.name);
console.log(student.age);
// New Keyword Assignment
function Student(name, age) {
    this.name = name;
    this.age = age;
}

function showStudent() {
    let newStudent = new Student("Sara", 25);

    document.getElementById("New_and_This").innerHTML =
        newStudent.name + " is " + newStudent.age + " years old.";
}
