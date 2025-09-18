/* ------ lastIndexOf Method ------- */

const paragraph = "I think Ruth's dog is cuter than your dog!";

let search_string = "dog";

console.log(`Index of the last ${search_string} is ${paragraph.lastIndexOf(search_string)}`) // 38

// Syntax -> Search String , Position()
// returns the last occurrence of the specified substring at an index less than or equal to the specified number.
// Postition > string length -> seaches the entire string
// Position >= 0 ->  looks for the specified substring only at index 0
// For not found -> returns -1

"canal".lastIndexOf("a"); // returns 3
"canal".lastIndexOf("a", 2); // returns 1
"canal".lastIndexOf("a", 0); // returns -1
"canal".lastIndexOf("x"); // returns -1
"canal".lastIndexOf("c", -5); // returns 0
"canal".lastIndexOf("c", 0); // returns 0
"canal".lastIndexOf(""); // returns 5
"canal".lastIndexOf("", 2); // returns 2

// It is case sensitive

"Blue Whale, Killer Whale".lastIndexOf("blue"); // returns -1