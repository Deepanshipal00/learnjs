/* ------ replace Method ------- */
// It is immutable and returns a new string
// string.replace(pattern, replacement);
// pattern: string or regex
// replacement: string or function

//  special replacement patterns

const name = "Hi, I am deepanshi"
const regex = /(deepanshi)/

console.log(name.replace("Hi", "$$"));  // $, I am deepanshi
console.log(name.replace("Hi", "$&")); // Hi, I am deepanshi
console.log(name.replace("Hi", "$`"));  // , I am deepanshi
console.log(name.replace("Hi", "$'"));  // , I am deepanshi, I am deepanshi
console.log(name.replace(regex, "$n")); // Hi, I am $n
console.log(name.replace(regex, "$<name>"));   //  Hi, I am $<name>

//  function as the replacement

function replacer(match, p1, p2, p3, offset, string, groups) {
  return [p1, p2, p3].join(" - ");
}

// match -> string, regex
// p1, p2, p3 -> //regex (pattern)

const newString = "abc12345#$*%".replace(/(\D*)(\d*)(\W*)/, replacer);
console.log(newString); // abc - 12345 - #$*%

// Examples

// regular expression in replace()

const str = "Twas the night before Xmas...";
const newStr = str.replace(/xmas/i, "Christmas");
console.log(newStr); // Twas the night before Christmas...

// Using the global and ignoreCase flags with replace()

const reg = /apples/gi
const str1 = "Apples are round, and apples are juicy.";
const newStr1 = str1.replace(reg, "oranges");
console.log(newStr1); // oranges are round, and oranges are juicy.


// Switching words in a string

const re = /(\w+)\s(\w+)/
const newName = "Deepanshi Pal";
const replaceName = newName.replace(re, "$2, $1");
console.log(replaceName); // Pal, Deepanshi

//  Using an inline function that modifies the matched characters

// const propertyName = 'Hi my Name is Deeepanshi'


// create slug

const input1 = "Fashion Vogue";
const input2 = "Private Limited";

function createSlug(...inputs){
  return inputs

  .filter(Boolean) //  // remove undefined/null/empty
          .join(" ")
          .replace(/[A-Z]/g, (match,offset) => (offset > 1? "-" : "") + match.toLowerCase())
          .replace(/\s+/g, "-")
          .toLowerCase()
          .replace(/[^a-z0-9\-]/g, '')
          .replace(/^-+|-+$/g, '')
          .replace(/-+/g, '-')
}


const slug = createSlug(input1, input2);
console.log(slug); // fashion-vogue-private-limited

// Replacing a Fahrenheit degree with its Celsius equivalent

function f2c(x){
  function convert(str, p1, offset, s){
    return `${((p1 - 32) * 5) / 9}C`
  }

  const s = String(x);
  const test = /(-?\d+(?:\.\d*)?)F\b/g;
  return s.replace(test, convert);
}

console.log(f2c("323F")); // 161.66666666666666C

// Making a generic replacer

console.log("abcd".replace(/(bc)/, (match, p1, offset) => `${match} (${offset})`)); // abc (1)d
// "I want to replace something in a string, but it depends on where or what exactly was matched
