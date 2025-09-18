/* ------ padEnd Method ------- */

// ads this string with a given string (repeated and/or truncated, if needed)
//  padEnd(targetLength, padString) -> padString is optional, default is space ' ' if not provided
console.log("abc".padEnd(10)); //"abc       "
console.log("abc".padEnd(10,"foo")); // "abcfoofoo"
console.log("abc".padEnd(6,"123456")); // "abc123"
console.log("abc".padEnd(1)); // "abc"

// Aligning text output

const label = "Total";
const value = "100";
console.log(`${label.padEnd(10)} : ${value}`); // Total      : 100

// Formatting Fixed width data

const items = [
  ["Apples", "5"],
  ["Oranges", "10"],
];

items.forEach(([name, qty]) =>{
    console.log(`${name.padEnd(10)}${qty.padStart(5)}`);
})

/*
Apples        5
Oranges      10
*/

// Masking or formatting strings
const id = "123";
console.log(id.padEnd(6, "*")); // 123***
