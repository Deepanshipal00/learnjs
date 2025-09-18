/* ------ replaceAll Method ------- */

// It return a new string or immutable does not affect the variable
// syntax = str.replaceAll(pattern, replacement)
// Pattern can be string, regex while regex must have global flag otherwise it will give type error and string will replace
// all string value (globally) into replacement value unlike replace that just replace the first occourred value in a string
// replacement can be a string or an invoked function 

// Returned values
const paragraph = "I think Ruth's dog is cuter than your dog!";
console.log(paragraph.replaceAll("dog", "monkey")); // I think Ruth's monkey is cuter than your monkey!

const regex = /dog/gi;
console.log(paragraph.replaceAll(regex, "ferret")); // I think Ruth's ferret is cuter than your ferret!

console.log("xxx".replaceAll("", "_")); // _x_x_x_
console.log("aabbcc".replaceAll("b", "."));  // aa..cc
console.log("aabbcc".replaceAll(/b/g, ".")); // aa..cc