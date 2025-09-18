/* ------ substring Method ------- */

// retruns part of string from indexStart to indexEnd
// Syntax -> subString(indexStart, indexEnd), indexEnd is optional
/*
indexEnd -> not defined (extract char to the str.length)
indexStart = indexEnd -> return empty string
indexStart < 0, or indexEnd > str.length it will be 0 and str.lenth, or in other cases they will swap the values
*/

const anyString = "Mozilla";

console.log(anyString.substring(0, 1)); // "M"
console.log(anyString.substring(1, 0)); // "M"

console.log(anyString.substring(0, 6)); // "Mozill"

console.log(anyString.substring(4)); // "lla"
console.log(anyString.substring(4, 7)); // "lla"
console.log(anyString.substring(7, 4)); // "lla"

console.log(anyString.substring(0, 7)); // "Mozilla"
console.log(anyString.substring(0, 10)); // "Mozilla"
