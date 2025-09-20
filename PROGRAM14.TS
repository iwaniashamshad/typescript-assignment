16.//More Guests: You just found a bigger dinner table, so now more space is
//available. Think of three more guests to invite to dinner.

//* Start with your program from Exercise 15. Add a print statement to the end of your program informing people that you found a
//bigger dinner table.

//* Add one new guest to the beginning of your array.

//* Add one new guest to the middle of your array.
//* Use append() to add one new guest to the end of your list.
//* Print a new set of invitation messages, one for each person in your list.

let guests=['Ali','wania','atika','misha'];
guests.forEach  (guest=>{
    console.log(`Dear ${guests},I will be honoured to invite you to dinner at my place`);

});
console.log("\nGood news! We found a bigger dinner table, so more guests can join us!");
// Add a new guest at the beginning

guests.unshift("maria");

//Add a new guest in the middle
const middleIndex = Math.floor(guests.length / 2);
guests.splice(middleIndex, 0, "shahood");

//Add a new guest at the end
guests.push("Wania");


//new invitations
console.log("NEW INVITATIONS");
guests.forEach(guest => { 
  console.log(`Dear ${guest}, I would be honored to invite you to dinner at my place.`);
});