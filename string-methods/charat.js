/* ------ CharAt Method ------- */

const anyString = "Brave new world";

//  the default value is 0 or index is 0 based
//  the first character is at index 0, the second at index 1, and so on

console.log(anyString.charAt()) //B
console.log(anyString.charAt(0)) //B
console.log(anyString.charAt(4)) //e
console.log(anyString.charAt(-1)) //""
console.log(anyString.charAt(999)) //""

// If the index value is out of bound it will return empty string ""
// charAt() may return lone surrogates, which are not valid Unicode characters.
