17.// Shrinking Guest List: You just found out that your new dinner table won’t arrive in time for the dinner, and you have space for only two guests.

// * Start with your program from Exercise 16. Add a new line that prints a message saying that you can invite only two people for dinner.

// * Remove guests from your list one at a time until only two names remain in your list. Each time you pop a name from your list, print
// a message to that person letting them know you’re sorry you can’t invite them to dinner.

// * Print a message to each of the two people still on your list, letting them know they’re still invited.

// * Remove the last two names from your list, so you have an empty list. Print your list to make sure you actually have an empty list at the end

let guests = ['Ali', 'Wania', 'Atika', 'Misha'];

// Old invitations
guests.forEach(guest => {
    console.log(`Dear ${guest}, I would be honored to invite you to dinner at my place.`);
});

// Inform about bigger table
console.log("\nGood news! We found a bigger dinner table, so more guests can join us!");

// Add a new guest at the beginning
guests.unshift("Maria");

// Add a new guest in the middle
const middleIndex = Math.floor(guests.length / 2);
guests.splice(middleIndex, 0, "Shahood");

// Add a new guest at the end
guests.push("Ahmed");

// New invitations
console.log("\nNEW INVITATIONS:");
guests.forEach(guest => { 
  console.log(`Dear ${guest}, I would be honored to invite you to dinner at my place.`);
});
//exercise 17
console.log("\nUnfortunately, the new dinner table won’t arrive on time. I can invite only two people for dinner.\n");

// Remove guests until only 2 left
while (guests.length > 2) {
    let removedGuest = guests.pop();  
    console.log(`Sorry ${removedGuest}, I can’t invite you to dinner.`);
}

// Messages for the 2 guests still invited
console.log("\nINVITED GUESTS:");
guests.forEach(guest => {
    console.log(`Dear ${guest}, you are still invited to dinner.`);
});

// Empty list
guests.pop();
guests.pop();

console.log("\nFinal guest list (should be empty):", guests);
