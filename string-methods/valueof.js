/* ------ valueOf Method ------- */
// returns this string value.

const y = new String("Hello world");
console.log(y.valueOf()); // 'Hello world'
/*
When JavaScript needs a primitive value (e.g., for numeric operations), it prioritizes calling valueOf().
When JavaScript needs a string representation (e.g., for string concatenation), it prioritizes calling toString().
*/