// 24. More Conditional Tests: You don’t have to limit the number of tests you create to 10. If you want to try more comparisons, write more tests. Have at least one True and one False result for each of the following:
// * Tests for equality and inequality with strings
// * Tests using the lower case function
// * Numerical tests involving equality and inequality, greater than and less than, greater than or equal to, and less than or equal to
// * Tests using "and" and "or" operators
// * Test whether an item is in a array// Exercise 24: More Conditional Tests

// 1. Equality and Inequality with strings
let fruit = "apple";
console.log("Is fruit == 'apple'? I predict True.");
console.log(fruit == "apple"); // True

console.log("Is fruit != 'apple'? I predict False.");
console.log(fruit != "apple"); // False


// 2. Tests using lowercase function
let city = "Karachi";
console.log("\nIs city.toLowerCase() == 'karachi'? I predict True.");
console.log(city.toLowerCase() == "karachi"); // True

console.log("Is city.toLowerCase() == 'lahore'? I predict False.");
console.log(city.toLowerCase() == "lahore"); // False


// 3. Numerical tests
let age = 25;
console.log("\nIs age == 25? I predict True.");
console.log(age == 25); // True

console.log("Is age > 30? I predict False.");
console.log(age > 30); // False

console.log("Is age < 30? I predict True.");
console.log(age < 30); // True

console.log("Is age >= 18? I predict True.");
console.log(age >= 18); // True

console.log("Is age <= 20? I predict False.");
console.log(age <= 20); // False


// 4. Tests using 'and' and 'or'
let score = 85;
console.log("\nIs score > 80 && score < 90? I predict True.");
console.log(score > 80 && score < 90); // True

console.log("Is score > 90 || score < 50? I predict False.");
console.log(score > 90 || score < 50); // False


// 5. Test whether an item is in an array
let colors = ["red", "green", "blue"];
console.log("\nIs 'green' in colors? I predict True.");
console.log(colors.includes("green")); // True

console.log("Is 'yellow' in colors? I predict False.");
console.log(colors.includes("yellow")); // False


// 6. Test whether an item is not in an array
console.log("\nIs 'black' not in colors? I predict True.");
console.log(!colors.includes("black")); // True

console.log("Is 'red' not in colors? I predict False.");
console.log(!colors.includes("red")); // False

// * Test whether an item is not in a array
console.log("\nIs 'black' not in colors? I predict True.");
console.log(!colors.includes("black")); // True

console.log("Is 'red' not in colors? I predict False.");
console.log(!colors.includes("red")); // False