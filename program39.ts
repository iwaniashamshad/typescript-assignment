// 41. Magicians: Make a array of magician’s names. Pass the array to a function
// called show_magicians(), which prints the name of each magician in the array.


// Function to display magician names
function show_magicians(magicians: string[]): void {
    for (let magician of magicians) {
        console.log(magician);
    }
}
let magicians: string[] = ["David Copperfield", "Harry Houdini", "Dynamo", "Criss Angel"];

show_magicians(magicians);
