/* ------ Search Method ------- */

// Search regex from string and returns the index of the first match of string
// /g flag has no effect on search result
// syntax -> str.search(regex)
// If it can't find the value returns -1
// can use case insensitive tag

const paragraph = "I think Ruth's dog is cuter than your dog!";
const regex = /[^\w\s']/g;

console.log(paragraph.search(regex)); // 41

console.log(paragraph[paragraph.search(regex)]); // !

const str = "hey JudE";
const re = /[A-Z]/;
const reDot = /[.]/;

console.log(str.search(re)); // 4
console.log(str.search(reDot)); // -1

// Check whether an email contains @

const email = "deepanshi@gmail.com";
if (email.search("@") !== -1){
    console.log("It's a valid format"); // It's a valid format
}

// Detect specific word pattern in a sentence
const string = "User: John (30)";
const hasUser = string.search(/^User:/) !== -1;
console.log(hasUser); //true