// 22. Intentional Error: If you haven’t received an array index error in one of your programs yet, try to make one happen. Change an index in one of your programs
// to produce an index error. Make sure you correct the error before closing the program.

// Exercise 22: Intentional Error

let cities: string[] = ["Karachi", "Lahore", "Islamabad", "Quetta"];

console.log("Correct access:");
console.log(cities[2]);  
// Intentional Error: Accessing index out of range
console.log("\nIntentional Error:");
console.log(cities[11]); 

// Corrected version
console.log("\nCorrected version:");
console.log(cities[cities.length - 1]);
