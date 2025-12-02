/* ------ indexOf Method ------- */

//Syntax = search string, position
const paragraph = "I think Ruth's dog is cuter than your dog!";

const searchterm = "dog"

let firstoccour = `The index of first ${searchterm} is ${paragraph.indexOf(searchterm)}`;
let secondoccour = `The index of second ${searchterm} is ${paragraph.indexOf(searchterm, paragraph.indexOf(searchterm) + 1)}`;


console.log(firstoccour)
console.log(secondoccour)

// Position -> Default is 0
/*
1. If it is less than 0 (nagative value), behaves as it would be 0
2. if position is greater than calling string lenght it will not search for the string -> not fount and returns -1
3 For empty string it returns 0
  if position is given then returns position
  if position is greater than string length it will return length of the string

  */

// It is Case sensitive
// Checking occurances -> whether a substring present in a string or not it will return -1 is not found
 console.log("Blue Whale".indexOf("Blue") !== -1); // true
 console.log("Blue Whale".indexOf("Wale") !== -1); // false

// Count occurances of letter in string

const str = "To be, or not to be, that is the question.";
let count = 0;
let position = str.indexOf("e")

while(position !== -1){
  count++;
  position = str.indexOf("e", position+1);
}

console.log(count) // 4