/* ------ split Method ------- */

// Split takas a pattern and divide it into string based on that into a list of substring in an array format
// Args -> Saperator (pattern), limit(upto value & could be optional)
// Saperator -> undefined, string, object, regex(array include this pattern)
// Limit -> should be a non negative integer, if it is 0 it will return empty array

/*
Non empty -> return value doesn't include saperator(pattern), if it appears at end or start then array have empty sting at that start or end
Pattern not appeared/undefined -> Return an array that has one element contain an entire string
empty string -> covert whole string into individual characters and retrun it as an array elements
*/

const str = "The quick brown fox jumps over the lazy dog.";
console.log(str.split(" "));
console.log(str.split(""));
console.log(str.split());

/*
[
  'The',   'quick',
  'brown', 'fox',
  'jumps', 'over',
  'the',   'lazy',
  'dog.'
]
[
  'T', 'h', 'e', ' ', 'q', 'u', 'i',
  'c', 'k', ' ', 'b', 'r', 'o', 'w',
  'n', ' ', 'f', 'o', 'x', ' ', 'j',
  'u', 'm', 'p', 's', ' ', 'o', 'v',
  'e', 'r', ' ', 't', 'h', 'e', ' ',
  'l', 'a', 'z', 'y', ' ', 'd', 'o',
  'g', '.'
]
[ 'The quick brown fox jumps over the lazy dog.' ]
*/

const emptyString = "";
console.log(emptyString.split(emptyString)); // []

// Function to split the string

function splitString(stringToSplit, saperator){
    const arrayofString = stringToSplit.split(saperator);

    console.log("The original string is: ", stringToSplit);
    console.log("The saperator is: ", saperator);
    console.log("The array has: ", arrayofString.length, "elements: ", arrayofString.join(" / ") );
}

const tempestString = "Oh brave new world that has such people in it.";
const monthString = "Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec";

const space = " ";
const comma = ",";

splitString(tempestString, space);
splitString(monthString, comma);
/*
The original string is:  Oh brave new world that has such people in it.
The saperator is:   
The array has:  10 elements:  Oh / brave / new / world / that / has / such / people / in / it.
The original string is:  Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec
The saperator is:  ,
The array has:  12 elements:  Jan / Feb / Mar / Apr / May / Jun / Jul / Aug / Sep / Oct / Nov / Dec
*/

// Removing spaces from a String
const names = "Harry Trump ;Fred Barney; Helen Rigby ; Bill Abel ;Chris Hand ";
const re = /\s*(?:;|$)\s*/;

console.log(names.split(re));
/*
[
  'Harry Trump',
  'Fred Barney',
  'Helen Rigby',
  'Bill Abel',
  'Chris Hand',
  ''
]
*/

// Split with limit
const myString = "Hello World. How are you doing?";
console.log(myString.split(" ", 3)); // [ 'Hello', 'World.', 'How' ]

// Split with regexp
const digitString = "Hello 1 word. Sentence number 2.";
console.log(digitString.split(/(\d)/)); // [ 'Hello ', '1', ' word. Sentence number ', '2', '.' ]
