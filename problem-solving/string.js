// Email Cleaner

/*
Concepts: trim(), toLowerCase()
Write a function cleanEmail(email) that:

Removes spaces from start and end
Converts to lowercase
Returns cleaned email
*/

function cleanEmail(email){
    return email.trim().toLowerCase()
}

console.log(cleanEmail("dEEPanshipal@gmail.com      "))

