// Take the number and print whether its is positive negative zero

// take a number
// check the number (positive, negative, zero)
// show the result


function numberTypeChecker(num){
    const number = num;
    let result;

    if(number > 0){
        result = `${number} is a positive integer`
    } else if(number < 0){
        result = `${number} is a negative integer`
    } else{
        result = `Zero! 0`
    }

    return result;
}

// console.log(numberTypeChecker(-5));

//Improved version

function numTypeChecker(num){
    // validate

    if(typeof num !== 'number' || Number.isNaN(num)){
        return "Invalid input: please provide a valid number.";
    }

    //check

    if (num > 0) return `${num} is positive`;
    if (num < 0) return `${num} is negative`;
    return "The number is zero";
}

// console.log(numTypeChecker("hello"));



// Check if number is even or odd

// even -> num % 2 == 0, else -> odd

function getNumberParity(num){
    //validate

    if(typeof num !== 'number'|| Number.isNaN(num)){
        return "Invalid input: please provide a valid number.";
    }

    // check

    if(num % 2 === 0) return `${num} is Even`;
    return `${num} is Odd`;
}

// console.log(getNumberParity(24));

// check if the number is divisible by 5

function checkDivisibilityof5(num){
    // validate

    if(typeof num !== 'number'|| Number.isNaN(num)){
        return "Invalid input: please provide a valid number.";
    }

    // check

    if(num % 5 === 0) return `${num} is divisible by 5`;
    return `${num} is not divisible by 5`;
}

// console.log(checkDivisibilityof5(55));

// Check if a number is both divisible by 3 and 5

function isDivisibleBy3And5(num){
    //validate

    if(typeof num !== 'number' || Number.isNaN(num)){
        return "Invalid input: please provide a valid number.";
    }

    // check

    if(num % 3 === 0 && num % 5 === 0) return `${num} is divisible by both 3 and 5`;
    if(num % 3 === 0) return `${num} is divisible by 3`;
    if(num % 5 === 0) return `${num} is divisible by 5`;
    return `${num} is not divisible by 3 and 5`;
}

// console.log(isDivisibleBy3And5(30));

// Another way to write

function divisibleBy3and5(num){
    //validate

    if(typeof num !== 'number' || Number.isNaN(num)){
        return "Invalid input: please provide a valid number.";
    }

    // check

    const divisibleBy3 = num % 3 === 0;
    const divisibleBy5 = num % 5 === 0;

    if(divisibleBy3 && divisibleBy5) return `${num} is divisible by both 3 and 5`;
    if(divisibleBy3) return `${num} is divisible by 3`;
    if(divisibleBy5) return `${num} is divisible by 5`;
    return `${num} is not divisible by 3 and 5`;
}

// console.log(divisibleBy3and5(33));

// check if a number is a leap year


function checkLeapYear(year){
    // validate

    if(typeof year !== 'number' || Number.isNaN(year)){
        return "Invalid input: please provide a valid number.";
    }

    if (!Number.isInteger(year)) {
    return "Year must be an integer.";
    }

    //check
    const dividedBy4 = year % 4 === 0;
    const dividedBy100 = year % 100 === 0;
    const dividedBy400 = year % 400 === 0;

    if(dividedBy4){
        if(dividedBy100){
            if(dividedBy400){
                return `${year} is a leap year`;
            }
            return `${year} is not a leap year`;
        }
        return `${year} is a leap year`;
    }
    return `${year} is not a leap year`;
}

// console.log(checkLeapYear(2026));

// Another way to write

function isYearLeap(year){
    // validate

    if(typeof year !== 'number' || Number.isNaN(year)){
        return "Invalid input: please provide a valid number.";
    }

    if (!Number.isInteger(year)) {
    return "Year must be an integer.";
    }

    //check
    const dividedBy4 = year % 4 === 0;
    const dividedBy100 = year % 100 === 0;
    const dividedBy400 = year % 400 === 0;

    const isLeap = (dividedBy4 && !dividedBy100) || dividedBy400

    return isLeap 
    ? `${year} is a leap year` 
    : `${year} is not a leap year`
}

// console.log(isYearLeap(2026));


// Take two number and print the larger one

function checkLargestIn2(num1, num2){
    // validate

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    return "Invalid input: please provide valid numbers.";
    }

   // equality check

   if(num1 === num2) return 'Both numbers are equal'

   return num1 > num2 
   ?  `${num1} is larger.`
   :  `${num2} is larger.`
}

// console.log(checkLargestIn2(23, 24));

// Take three number and print the largest

function checkLargestIn3(num1, num2, num3){
    // validate

    if(!Number.isFinite(num1) || !Number.isFinite(num2) || !Number.isFinite(num3)){
       return "Invalid input: please provide valid numbers."; 
    }

    // equality check

    if(num1 === num2 && num2 === num3) return `Numbers are equal`;

    // condition check

    if(num1 > num2){
        return num1 > num3 ? `${num1} is larger` : `${num3} is largest`;
    }else{
        return num2 > num3 ? `${num2} is larger` : `${num3} is largest`;
    }

}

// console.log(checkLargestIn3(5, 4, 2));

// another way to write

function numLargestIn3(num1, num2, num3){
    // validate

    if(!Number.isFinite(num1) || !Number.isFinite(num2) || !Number.isFinite(num3)){
       return "Invalid input: please provide valid numbers."; 
    }

    // equality check

    if(num1 === num2 && num2 === num3) return `Numbers are equal`;

    // condition check

    const max = Math.max(num1, num2, num3);

    return `${max} is largest`;

}

// console.log(numLargestIn3(3, 4, 5));

// Take a temperature value and print "cold", "warm", or "hot" using range condition

function checkTemperature(val){
    // validation
    if(!Number.isFinite(val)){
        return "Invalid input: please provide valid number."; 
    }

    // check
    if(val <= 10) return `Temperature is cold.`;
    if(val < 30) return `Temperature is warm.`;
    return `Temperature is hot.`

    //or
    // if(val > 10 && val < 30) return `Temperature is warm`
}

// console.log(checkTemperature(15));

// Take a character and check if it's a vowel or consonant

function checkCharacterType(input){
    //validation

    if(typeof input !== 'string' || input.trim().length ===  0 || input.trim().length > 1){
        return "Invalid input: please provide valid character."; 
    }

    const char = input.toLowerCase();

    // check

    if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
        return `${char} is a vowel.`
    }
    return `${char} is a consonant.`

}

// console.log(checkCharacterType(""))

// Another way to write

function checkAlphabetType(input){
    if(typeof input !== 'string'){
        return "Invalid input: please provide valid character."; 
    }

    const char = input.trim().toLowerCase();

    // length validation

    if(char.length !== 1) return "Invalid input: please provide valid character."; 

    // alphabet check

    if(!/[a-z]/.test(char)) return "Invalid input: please provide an alphabetic character.";

    const vowel = ["a", "e", "i", "o", "u"];

    return vowel.includes(char) ? `"${char}" is vowel.` : `"${char}" is consonant.`;
}

// console.log(checkAlphabetType('i'));

// Take a character and check whether it's uppercase, lowercase, a digit or a special character

function checkCharType(input){
    if (typeof input !== "string" || input.length !== 1) {
        return "Invalid input: please provide a single character string.";
    }

    if(/[a-z]/.test(input)) return `${input} is a lowercase character.`;
    if(/[A-Z]/.test(input)) return `${input} is an uppercase character.`;
    if(/[0-9]/.test(input)) return `${input} is a digit`;
    return `${input} is a special character.`;

}

console.log(checkCharType("1"));

