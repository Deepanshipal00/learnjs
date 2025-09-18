/* ------ startsWith Method ------- */

// Whether the string starts with the given character or not -> return true/false
// Syntax -> startsWith(searchString, position)
// It is case sensitive

const str = "To be, or not to be, that is the question.";

console.log(str.startsWith("To be")); // true
console.log(str.startsWith("not to be")); // false
console.log(str.startsWith("not to be", 10)); // true