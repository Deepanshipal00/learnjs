/* ------ String() Method ------- */

// the function produces a string (the primitive type) as promised. However, the constructor produces an instance of the type String (an object wrapper)

const a = new String("Hello world"); // a === "Hello world" is false
const b = String("Hello world"); // b === "Hello world" is true
a instanceof String; // is true
b instanceof String; // is false
typeof a; // "object"
typeof b; // "string"

// String() is the only case where a symbol can be converted to a string without throwing, because it's very explicit.