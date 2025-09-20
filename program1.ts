3.//Name Cases: Store a person’s name in a variable, and then print that person’s name in lowercase, uppercase, and titlecase.
const name="ali";
//upper case
console.log("upper case:",name.toUpperCase());
//lower case
console.log("lower case:",name.toLowerCase());
//title case
const titlecase= name.charAt(0).toUpperCase()+name.slice(1).toLowerCase();
console.log("title case:" ,titlecase);