/* ------ matchAll Method ------- */

// return an iterator of all matches of a string against a regular expression, including capturing groups
// You want all matches, not just the first.
// You want detailed match information, including captured groups, indexes, etc.
// regexp must have the g flag (/pattern/g)
// Returns an iterator, not an array. You can spread it or loop through it.

const text = "Name: Alice, Name: Bob";
const regex = /Name: (\w+)/g;

const matches = text.matchAll(regex);

for(const match of matches){
    console.log(match[1])  // Alice Bob
}

// Convert to array using spread
const input = "Color: red, Color: blue";
const regexInput = /Color: (\w+)/g;

const result = [...input.matchAll(regexInput)]

console.log(result[1])
/*
[
  'Color: blue',
  'blue',
  index: 12,
  input: 'Color: red, Color: blue',
  groups: undefined
]
*/

// Capturing multiple groups

const logs = "User: Alice (24), User: Bob (30)";
const regexLogs = /User: (\w+) \((\d+)\)/g;

const users = [...logs.matchAll(regexLogs)].map(match =>({
    name: match[1],
    age: parseInt(match[2])
}))

console.log(users);  // [ { name: 'Alice', age: 24 }, { name: 'Bob', age: 30 } ]

// Extracting markdown links
const markdown = "Check [Google](https://google.com) and [GitHub](https://github.com)";
const regexMarkdown = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

const links = [...markdown.matchAll(regexMarkdown)].map(link=>({
    text: link[1],
    url: link[2]
}))

console.log(links);
/*
[
  { text: 'Google', url: 'https://google.com' },
  { text: 'GitHub', url: 'https://github.com' }
]
*/

const newDate = new Date(2025, 1, 23, 5, 3, 45)
