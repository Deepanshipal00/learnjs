/* ------ repeat Method ------- */

// used to repeat a string a specified number of times and return the new concatenated result.
// Syntax - str.repeat(count) -> count should be non negative integer | decimal converts into integers
// A new string consisting of the original string repeated count times. 

// Drawing separators or lines

console.log("=".repeat(30));

// Masking parts of sensitive data

const last4 = "7890";
const mask = "*".repeat(12) + last4;
console.log(mask); // ************7890

// Creating visual loading indicators or progress bars
function renderProgressBar(percentage){
    const filled = "█".repeat(Math.floor(percentage/10));
    const empty = "░".repeat(10 - Math.floor(percentage/10));
    return filled + empty
}

console.log(renderProgressBar(70))
