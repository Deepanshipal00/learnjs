/* ------ CharPointAt Method ------- */

// Zero-based index

/*
This method is particularly useful for handling characters outside the Basic Multilingual Plane (BMP), such as emojis or ideograms, which might be represented by multiple UTF-16 code units. 
*/

let text = "Hello 👋 World";

// Get the code point of 'H'
let codePointH = text.codePointAt(0);
console.log(`Code point of 'H': ${codePointH}`); // Output: 72

// Get the code point of the waving hand emoji
let codePointEmoji = text.codePointAt(6);
console.log(`Code point of '👋': ${codePointEmoji}`); // Output: 128075 (the correct Unicode code point for the emoji)

// If you used charCodeAt() on the emoji's first surrogate:
let charCodeEmojiPart1 = text.charCodeAt(6);
console.log(`charCodeAt of '👋' (first part): ${charCodeEmojiPart1}`); // Output: 55357 (the first surrogate code unit)

