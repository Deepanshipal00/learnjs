/*
Extract domain from email
Input: "john.doe@gmail.com" → Output: "gmail.com".
👉 Methods: split(), slice(), indexOf().
*/

/*
remover edgecases faulters - trim, lowercase, spaces
check input - validate by regex through match 
*/


// function extractEmailData(email){
//     if(email.match(/^[\w.-]+@[\w.-]+\.\w+$/) !== null){
//     const correctEmail = email.trim().toLowerCase().replace(/\s*/, "");
//     const [username, domain] = correctEmail.split("@");
//     return [username, domain]
//     }else{
//         throw new Error("Invalid email format");
//         // return null;
//     }
// }


//  Other variations

function extractEmailData(email){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const cleaned = email.trim().toLowerCase().replace(/\s+/g, "");

    if(!emailRegex.test(cleaned)){
        return null
    }

    const [username, domain] = cleaned.split('@');
    return {username, domain}
}

console.log(extractEmailData("deepanshi123@gmail.com"))