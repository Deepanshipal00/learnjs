/* ------ toWellFormed Method ------- */
// toWellFormed() method of String values returns a string where all lone surrogates of this string are replaced with the Unicode replacement character

const illFormed = "https://example.com/search?q=\uD800";

console.log(encodeURI(illFormed.toWellFormed()));

//  https://example.com/search?q=%EF%BF%BD