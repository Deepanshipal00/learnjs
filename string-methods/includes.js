/* ------ includes Method ------- */

const word = "fox";

console.log(
    `The word ${word} ${word.includes("fox")? "is": "is not"} present in the sentence`
)

// Includes (search string, position)
// Position tells where to start searching for the text, default value is 0 and its optional
// Empty string also consider true
// Boolean value is retured
// It is case sensitive but we can get desired output using two method together

const string = "Hello, I am Deepanshi"

console.log(string.toLowerCase().includes("deepanshi")); //true