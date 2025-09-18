/* ------ padStart Method ------- */

// ads this string with a given string (repeated and/or truncated, if needed)
//  padStart(targetLength, padString) -> padString is optional, default is space ' ' if not provided

console.log("123".padStart(10));  //        123
console.log("123".padStart(10, "foo")); // foofoof123
console.log("123".padStart(6, "123456")); // 123123
console.log("123".padStart(8, "0")); // 00000123
console.log("123".padStart(1)); // 123

// Formatting number

const invoiceNumber = "7";
console.log(invoiceNumber.padStart(5, "0")) // 00007

// Displaying formatted dates/times

const day = "3";
const formattedDay = day.padStart(2, "0");
console.log(formattedDay); // 03

// Hiding parts of sensitive data (masking)
const cardLast4 = "5346";
const mask = cardLast4.padStart(16, "*");
console.log(mask); // ************5346