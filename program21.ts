// 23. Conditional Tests: Write a series of conditional tests. Print a statement
// describing each test and your prediction for the results of each test. Your code
// should look something like this:
// let car = 'subaru';
// console.log("Is car == 'subaru'? I predict True.")
// console.log(car == 'subaru')
// * Look closely at your results, and make sure you understand why each line evaluates to True or False.
// * Create at least 10 tests. Have at least 5 tests evaluate to True and another 5 tests evaluate to False.
// Exercise 23: Conditional Tests

let car = 'subaru';

console.log("Is car == 'subaru'? I predict True.");
console.log(car == 'subaru');   // True

console.log("Is car === 'subaru'? I predict True.");
console.log(car === 'subaru');  // True

console.log("Is car != 'toyota'? I predict True.");
console.log(car != 'toyota');   // True

console.log("Is car.length == 6? I predict True.");
console.log(car.length == 6);   // True

console.log("Is car.toUpperCase() == 'SUBARU'? I predict True.");
console.log(car.toUpperCase() == 'SUBARU');  // True


// Now False tests
console.log("\nIs car == 'toyota'? I predict False.");
console.log(car == 'toyota');   // False

console.log("Is car === 'Subaru'? I predict False.");
console.log(car === 'Subaru');  // False (case-sensitive)

console.log("Is car.length > 10? I predict False.");
console.log(car.length > 10);   // False

console.log("Is car.startsWith('a')? I predict False.");
console.log(car.startsWith('a'));   // False

console.log("Is car == 'SUBARU'? I predict False.");
console.log(car == 'SUBARU');   // False (case-sensitive)
