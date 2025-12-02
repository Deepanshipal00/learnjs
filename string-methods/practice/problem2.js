/*
Check if a word is a palindrome
Example: "madam" → true, "hello" → false.
👉 Methods: split(), reverse(), join(), maybe loops too.
*/

/*
word 
palindrome - word from starting index matching with its exact end index / palindrome is same if it is reversed
0 1 2 3 4 - m a d a m 
check - 
 1. Half split and compare 
 2. reverse and check
*/


function isPalindrome(str){
    const checkString = str.trim().toLowerCase().replace(/\s+/g,"").replace(/[^a-z0-9]/g, "");;
    return checkString === checkString.split("").reverse().join("");
}

console.log(isPalindrome("Madam"));


// understand things clearly from different angles specialy base level things before starting code
/*
What edge cases break my code?

Can I make it more reusable (self-contained function instead of logic outside)?

Can I write it concisely without losing readability?
*/