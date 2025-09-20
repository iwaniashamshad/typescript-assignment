// 42. Great Magicians: Start with a copy of your program from Exercise 39.
// Write a function called make_great() that modifies the array of magicians by adding
// the phrase the Great to each magician’s name. Call show_magicians() to
// see that the list has actually been modified.

// Function to display magician names
function show_magicians(magicians: string[]): void {
    for (let magician of magicians) {
        console.log(magician);
    }
}

// Function to modify magician names
function make_great(magicians: string[]): void {
    for (let i = 0; i < magicians.length; i++) {
        magicians[i] = magicians[i] + " the Great";
    }
}

// Array of magician names
let magicians: string[] = ["David Copperfield", "Harry Houdini", "Dynamo", "Criss Angel"];

// Modify the magicians by adding "the Great"
make_great(magicians);

// Show the modified magicians
show_magicians(magicians);
