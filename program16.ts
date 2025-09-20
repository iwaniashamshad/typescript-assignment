18.//  Seeing the World: Think of at least five places in the world you’d like to visit.

// * Store the locations in a array. Make sure the array is not in alphabetical order.

// * Print your array in its original order.

// * Print your array in alphabetical order without modifying the actual list.

// * Show that your array is still in its original order by printing it.

// * Print your array in reverse alphabetical order without changing the order of the original list.

// * Show that your array is still in its original order by printing it again.

// * Reverse the order of your list. Print the array to show that its
// order has changed.

// * Reverse the order of your list again. Print the list to show it’s back to its original order.

// * Sort your array so it’s stored in alphabetical order. Print the array to show that its order has been changed.

// * Sort to change your array so it’s stored in reverse alphabetical order. Print the list to show that its order has changed.
const places=['Turkey','Murree','Mauritious','London','America'];

//original order
console.log(places);
//alphabetical order
console.log("\n Alphabetical order");
console.log([...places].sort());

//still in its original order
console.log(places);

//print in reverse alphabetical order
console.log("print in reverse alphabetical order");
console.log([...places].sort().reverse());

//still in its original order
console.log(places);

//reverse the order of the list
places.reverse();
console.log("\nReversed order:");
console.log(places);

// Reverse again to get back to original order
places.reverse();
console.log("\nBack to original order:");
console.log(places);

// Sort the array in alphabetical order (changes the list)
places.sort();
console.log("\nSorted in alphabetical order:");

console.log(places);
// Sort the array in reverse alphabetical order (changes the list)
places.sort().reverse();
console.log("\nSorted in reverse alphabetical order:");
console.log(places);