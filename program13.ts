//15. Changing Guest List: You just heard that one of your guests can’t make the
//dinner, so you need to send out a new set of invitations. You’ll have to think of
//someone else to invite.

//* Start with your program from Exercise 14. Add a print statement at the
//end of your program stating the name of the guest who can’t make it.

//* Modify your list, replacing the name of the guest who can’t make it with
//the name of the new person you are inviting.

//* Print a second set of invitation messages, one for each person who is still
//in your list.


let guests=['Ali','wania','atika','misha'];
guests.forEach  (guest=>{
    console.log(`Dear ${guests},I will be honoured to invite you to dinner at my place`);

});
//guest who is unable to come at dinner
console.log("UNABLE TO ATTEND")
const unable= "atika";
console.log(`\n unfortunately, ${unable} to attend the diner`);

//replace it with another guest
const newguest="Omaima";
guests[guests.indexOf (unable)]=newguest;

//new invitations
console.log("NEW INVITATIONS");
guests.forEach(guest => { 
  console.log(`Dear ${guest}, I would be honored to invite you to dinner at my place.`);
});