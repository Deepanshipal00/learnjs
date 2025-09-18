/* ------ slice Method ------- */

// extract a section of string and returns a new value without modifing the original string
// slice(indexStart, indexEnd) indexEnd is optional it will automatically takes the last index of a string
// slice extract upto but not including indexEnd 
// if indexStart >= string.length it will return empty string ""
// if indexStart omitted undefined, can't be convert to number it will be assumed as 0
console.log("string".slice(undefined)) // string
console.log("string".slice("d")) // string

const str = "The quick brown fox jumps over the lazy dog.";

console.log(str.slice(31)); // the lazy dog.
console.log(str.slice(4, 19));  // quick brown fox
console.log(str.slice(-4)); // dog.
console.log(str.slice(-9, -5)); // lazy

// get file extension
const filename = "resume.pdf";
const extension = filename.slice(filename.lastIndexOf(".") + 1);
console.log(extension); // pdf

// hide part of an email
const email = "john.doe@example.com";
const masked = email.slice(0,2) + "****" + email.slice(email.indexOf("@"));
console.log(masked); // jo****@example.com

// Truncate a string for UI display

const desc = "This is a long description text.";
console.log(desc.slice(0,10) + "..."); // This is a ...