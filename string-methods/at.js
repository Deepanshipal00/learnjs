/* ------ AT ------- */

// We can use both negative and positive value

const name = "Deepanshi"

const message = `the first character of my name is ${name.at(0)} and the last character is ${name.at(-1)}`;
console.log(message);


console.log(name.at(11)); // undefined
// if the index value is out of bound it will return undefined
