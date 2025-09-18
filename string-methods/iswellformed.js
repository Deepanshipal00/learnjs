
// ------- isWellFormed --------

// isWellFormed() method of String values returns a boolean indicating whether this string contains any lone surrogates.
// Returns in boolean value

const strings = [
  // Lone leading surrogate
  "ab\uD800",
  "ab\uD800c",
  // Lone trailing surrogate
  "\uDFFFab",
  "c\uDFFFab",
  // Well-formed
  "abc",
  "ab\uD83D\uDE04c",
];

for(str of strings){
  console.log(str.isWellFormed());
}
// false * 4 true *2