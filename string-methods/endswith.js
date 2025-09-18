/* ------ endswith Method ------- */

// Parameters - str.endsWith(searchString, length) while length is optional

const str = "To be, or not to be, that is the question.";

console.log(str.endsWith("question.")); // true
console.log(str.endsWith("to be")); // false
console.log(str.endsWith("to be", 19)); // true

// It is case sensitive

const value = "JavaScript"

console.log(value.endsWith("script")) //false