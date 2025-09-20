// 19. Dinner Guests: Working with one of the programs from Exercises 14 through 18, print a message indicating the number
// of people you are inviting to dinner.

let guests: string[] = ["Ali", "Wania", "Atika", "Misha"];

guests.forEach(guest => {
  console.log(`Dear ${guest}, I would be honored to invite you to dinner at my place.`);
});

// Print the number of people invited
console.log(`\nI am inviting ${guests.length} people to dinner.`);
