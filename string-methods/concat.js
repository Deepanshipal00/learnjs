/* ------ Concat Method ------- */


// It returns a new string, don't change the initial string

// If the value type is not a string then it will convert it and concatenate
const hello = new String("Hello, ")

console.log(hello.concat("Deepanshi", " Have a nice day!")); // Hello, Deepanshi Have a nice day!


const greetList = ["Hello", " ", "Venkat", "!"];
console.log("".concat(...greetList));  //Hello Venkat!


"".concat({}); // "[object Object]"
"".concat([]); // ""
"".concat(null); // "null"
"".concat(true); // "true"
"".concat(4, 5); // "45"