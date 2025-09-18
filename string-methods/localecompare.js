/* ------ localeCompare Method ------- */

// compare two strings according to the sort order of the current locale (language + region settings)
//  It returns a number that indicates whether a string comes before, after, or is equal to another string in sort order.
//  -1, 0, 1
// str1.localeCompare(str2, [locales], [options])
//  "en", "fr", "de", "hi-IN" -> locales || sensitivity, ignorePunctuation -> option

console.log("apple".localeCompare("banana")); // -1
console.log("grape".localeCompare("grape"));  // 0
console.log("peach".localeCompare("apple"));  // 1

console.log("ä".localeCompare("x", "de")); //german -1
console.log("ä".localeCompare("x", "sv")); //swedish  1

console.log("a".localeCompare("A", "en", {sensitivity: "base"})); // 0
console.log("a".localeCompare("A", "en", {sensitivity: "case"})); // -1
// accent, varient, ignorepuntuation

// Used in sorting

const items = ["Banana", "orange", "kiwi", "Peach", "apple"];
items.sort((a, b) => a.localeCompare(b, "en", {sensitivity: "base"})); // [ 'apple', 'Banana', 'kiwi', 'orange', 'Peach' ]
console.log(items);