/* ------ match Method ------- */

// used to retrieve the result of matching a string against a regular expression.
// Syntax - str.match(regexp)
// pass string or regexp (string will convert into regexp but without g flag)
/*
Regex has global flag
If the regex has the g (global) flag:
  Returns an array of all matches (without capturing groups).
  Returns null if no match is found.

If the regex does not have the g flag:
  Returns an array with detailed info about the first match:
  match[0]: full match
  match[1...n]: captured groups (if any)
 .index: position of the match
 .input: the original string
  Returns null if no match is found.
*/

const str = 'The rain in SPAIN stays mainly in the plain';
const result = str.match(/ain/);
console.log(result);  
/* [
  'ain',
  index: 5,
  input: 'The rain in SPAIN stays mainly in the plain',
  groups: undefined
] */

const result2 = str.match(/ain/g);
console.log(result2) // [ 'ain', 'ain', 'ain' ]

const result3 = str.match(/ain/gi); //case insensitive
console.log(result3)  // [ 'ain', 'AIN', 'ain', 'ain' ]

// Using capturing groups
const info = 'Name: John Doe';
const result4 = info.match(/Name: (\w+) (\w+)/);
console.log(result4);
/*
[
  'Name: John Doe',
  'John',
  'Doe',
  index: 0,
  input: 'Name: John Doe',
  groups: undefined
]
*/

// Real World Examples

// Email Validation without capturing

function isValidEmail(email){
    return email.match(/^[\w.-]+@[\w.-]+\.\w+$/) !== null
}

console.log(isValidEmail("deepanshi")); // false
console.log(isValidEmail("deepanshi@gmail.com")); //true

// Used in form validations in frontend or backend.

// Extracting all hashtags from social media post

const post = "Loving the vibes! #summer #sun #beachlife";
const hastags = post.match(/#\w+/g);
console.log(hastags); // [ '#summer', '#sun', '#beachlife' ]

// Extracting phone numbers
const text = "Call us at 9876543210 or 0123-456789";
const phoneNumbers = text.match(/\b\d{10}\b|\b\d{4}-\d{6}\b/g);
console.log(phoneNumbers);  // [ '9876543210', '0123-456789' ]

// Extracting mentions

const comment = "@alice please check this with @bob";
const mentions = comment.match(/@\w+/g);
console.log(mentions); // [ '@alice', '@bob' ]

// Parsing URL from text
const message = "Visit https://openai.com and http://example.org";
const url = message.match(/https?:\/\/[^\s]+/g);
console.log(url);  // [ 'https://openai.com', 'http://example.org' ]

// Finding all words in a sentence

const sentence = "How are you doing today?";
const words = sentence.match(/\b\w+\b/g);
console.log(words);   // [ 'How', 'are', 'you', 'doing', 'today' ]

// Extract date from log string

const log = "User logged in at 2025-07-19 22:45";
const date = log.match(/\d{4}-\d{2}-\d{2}/);
console.log(date?.[0]);  // 2025-07-19

// Detecting if password containing special characters
function containSpecialChar(password){
    return password.match(/[^A-Za-z0-9]/) !== null
}

console.log(containSpecialChar("Deep123")); //false
console.log(containSpecialChar("Deep1234@!"));  //true
