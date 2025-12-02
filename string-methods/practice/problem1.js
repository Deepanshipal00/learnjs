/*
Username Sanitizer
Write a function that takes a username input and:

Removes leading/trailing spaces.

Converts everything to lowercase.

Replaces spaces inside the username with underscores.

👉 Methods you might use: trim(), toLowerCase(), replaceAll().

*/

// Normalize the input - trim, lowercase, repalace spaces with underscore and special character with empty string

function sanitizeUsername(username, saperator = "_"){
    return username
    .trim()
    .toLowerCase()
    .replaceAll(/\s+/g, saperator)
    .replaceAll(/[^a-z0-9_]/g, "")
}

console.log(sanitizeUsername("Deepanshi   Pal@"))


//Learnings from this

// Question user input could be
// what if requirement change
// make code flexible without rewriting it
