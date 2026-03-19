// Email Cleaner

/*
Concepts: trim(), toLowerCase()
Write a function cleanEmail(email) that:

Removes spaces from start and end
Converts to lowercase
Returns cleaned email
*/

function cleanEmail(email){
    const trimmedEmail = email.trim()
    const cleanedEmail = trimmedEmail.toLowerCase()

    return cleanedEmail;
}

console.log(cleanEmail("dEEPanshipal@gmail.com      "))

/*
Username Validator
Create isValidUsername(username) that returns true if:

Username doesn't include spaces
Doesn't start with a number
Doesn't end with special characters like - or _
*/

function isValidUsername(username){
    const includeSpace = username.includes(" ")
    const startsWithDigit = /^[0-9]/.test(username)
    const endWithSpcChar = /[^a-zA-Z0-9]$/.test(username)
    
    return !includeSpace && !startsWithDigit && !endWithSpcChar
}

console.log(isValidUsername("deepa0nshi"))

function getFileExtension(filename){
    const lastIndex = filename.lastIndexOf(".")
    const fileExtName = filename.slice(lastIndex + 1)

    if(lastIndex === -1) throw new Error("Invalid input: provide valid filename")

    return fileExtName;
}

function getInitials(fullname){
    
}
