/* ------ CharCodeAt Method ------- */

// Zero-based index
// Return value - integer between 0 and 65535
// If index is out of range it will return NaN

const string = "Hello"

console.log(string.charCodeAt(0)) //72
console.log(string.charCodeAt(3)) //108
console.log(string.charCodeAt(10))  //NaN