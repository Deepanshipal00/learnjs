/* ------ Normalize Method ------- */
// normalize Unicode strings, ensuring consistent text encoding — especially useful when dealing with characters that look identical but are composed differently.
//  Syntax : str.normalize([form]) -> form is optional
/*
| Form   | What It Does                                | Use Case                             |
| ------ | ------------------------------------------- | ------------------------------------ |
| `NFC`  | Compose characters (combine base + accents) | Most common; for display and storage |
| `NFD`  | Decompose into base + combining marks       | Advanced matching or analysis        |
| `NFKC` | Compose + compatibility mappings            | Useful for security/input matching   |
| `NFKD` | Decompose + compatibility mappings          | Canonical + formatting breakdown     |
*/

// Normalize strings for comparison

const str1 = 'é';             // U+00E9
const str2 = 'e\u0301';       // 'e' + combining accent
console.log(str1 === str2);   //false
console.log(str1.normalize() === str2.normalize());  //true

//  Detect duplicates in user input

const users = ["José", "José"]; // visually same

const unique = Array.from(new Set(users.map(u => u.normalize())));
console.log(unique);  // [ 'José' ]

// Remove accents/diacritics (strip to plain letters)

const accented = "Crème brûlée";
const plain = accented.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

console.log(plain); //Creme brulee

/*
International or multilingual data (e.g., French, Japanese, Hindi)

Search functionality (e.g., type "cafe" and match "café")

Security or sanitization (e.g., preventing Unicode lookalike attacks)

Text processing (e.g., NLP, spell check, matching accented characters)

Database comparisons or deduplication with Unicode inconsistencies
*/