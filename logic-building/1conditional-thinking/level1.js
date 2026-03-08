// Take a number and print whether it’s positive, negative, or zero. 

/*
validate the integer
condition - if greater than 0 (positive), if less than 0 (negative), if equals to zero (zero)
*/

function checkIntegerType(num) {
    if (!Number.isInteger(num)) {
        return "Invalid input: please input the valid integer."
    }

    if (num === 0) return "Zero"
    return num > 0 ? "Positive" : "Negative"

}

// Check if a number is even or odd. 

/*
validate that input is an integer
if num % 2 === 0 "Even" otherwise "Odd"
*/

function checkEvenOrOdd(num) {
    if (!Number.isInteger(num)) {
        return "Invalid input: Please give a valid input"
    }

    return num % 2 === 0 ? "Even" : "Odd"
}

// Check if a number is divisible by 5.

/*
validate that input is an integer
if num % 5 === 0 "Divisible by 5" otherwise "Not divisible by 5"
*/

function isDivisibleBy5(num) {
    if (!Number.isInteger(num)) {
        return "Invalid input: please give a valid input."
    }

    return num % 5 === 0 ? "Divisible by 5" : "Not divisible by 5"
}

//Check if a number is divisible by both 3 and 5.

/*
validate that input is an integer
check divisiblity by both 3 and 5 by LCM - 15
check single divisiblity for 3 or 5
if not divisible by any of them - not divisible by 3 or 5
*/

function isDivisibleBy3And5(num) {
    if (!Number.isInteger(num)) {
        return "Invalid input: please give a valid input."
    }

    if (num % 15 === 0) return "Divisible by both 3 and 5"
    if (num % 3 === 0) return "Divisible by 3"
    if (num % 5 === 0) return "Divisible by 5"
    return "Not divisible by 3 or 5"
}

// Check if a given year is a leap year.

/*
validate that input is an integer
check isleap 
divisible by 4 but not divisible by 100 or divisible by 400
*/

function isLeapYear(year) {
    if (!Number.isInteger(year)) {
        return "Invalid input: please give a valid input."
    }

    if (year < 1000 || year > 9999) {
        return "Invalid year"
    }

    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0

    return isLeap ? "Leap Year" : "Not a Leap Year"
}

// Take two numbers and print the larger one

/*
validate both that inputs are integers, check equality
compare num 1 with num2 if num1 > num2 - num1 is larger else num2 is larger
*/

function largerOfTwo(num1, num2) {
    if (!Number.isInteger(num1) || !Number.isInteger(num2)) {
        return "Invalid input: please give the valid input."
    }

    if (num1 === num2) return `${num1} and ${num2} are equal`

    return num1 > num2 ? `${num1} is larger` : `${num2} is larger`
}

// Take three numbers and print the largest.

/*
validate all numbers are integers
equality check
if num1 > num2 -> compare num1 with num3 | true - num1 | false - num3
else -> compare num2 with num3 |true - num2 | false num3
*/

function largerofThree(num1, num2, num3) {
    if (!Number.isInteger(num1) || !Number.isInteger(num2) || !Number.isInteger(num3)) {
        return "Invalid input: please give the valid input."
    }

    if (num1 === num2 && num2 === num3) return "All numbers are equal"

    if (num1 > num2){ 
            return num1 > num3 ? `${ num1 } is larger`: `${ num3 } is larger`; 
        } 
        else{ 
            return num2 > num3 ? `${ num2 } is larger` : `${ num3 } is larger`; 
        }
}

console.log(largerofThree(4, 3, 4))


// Take a temperature value and print “Cold”, “Warm”, or “Hot” using range conditions.

/*
validate the value as integer
if val <= 10 it means cold, if val <= 30 it means warm, else hot
*/

function temperature(val){
    if(!Number.isInteger(val)){
        return "Invalid input: please give a valid"
    }

    if(val <= 10) return "Cold"
    if(val <= 30) return "Warm"
    return "Hot"
}

// Take a character and check if it’s a vowel or consonant.

/*
input char provided - need to check whether it's string or different datatype
trim and lowercase the char 
length of the char must be 1
check its an alphabet
create an array of elements that have vowels inside and check it with the include method
true - vowel | false - consonent
*/

function isVowelOrConsonant(input){
    if(typeof input !== "string") return "Invalid input: please provide a string character"
    
    const char = input.trim().toLowerCase();

    if(char.length !== 1) return "Please provide a single character"
    if (!/[a-z]/.test(char)) return "Please provide an alphabet character"

    const vowels = ["a", "e", "i", "o", "u"]

    return vowels.includes(char) ? "Vowel" : "Consonant"

}

// Take a character and check whether it’s uppercase, lowercase, a digit, or a special character. 
/*
Validate string
charcter length must be 1
check uppercase char
check lowercase char
check digit
check speacial char
*/

function checkCharType(input){
    if(typeof input !== "string" || input.length !== 1){
        return "Invalid input: please provide a single character"
    }

    if (/[a-z]/.test(input)) return "Lowercase character"
    if (/[A-Z]/.test(input)) return "Uppercase character"
    if(/[0-9]/.test(input)) return "Digit"
    return "Special Character"
}

// Nested If & Multiple Conditions 

// 1. Take three sides and check if they form a valid triangle.

/*
check all the side are integers
apply conditions - side1 + side2 > side3 && side2 + side3 > side1 && side1 + side3 > side2
true - Triangle is valid | False - Triangle is not valid
*/

function isValidTriangle(side1, side2, side3){
    if(!Number.isFinite(side1) || !Number.isFinite(side2) || !Number.isFinite(side3)){
        return "Invalid input: please provide valid side lengths"
    }

    return (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1)
    ? "Valid Triangle" : "Invalid Triangle"
}

// If the sides form a valid triangle, determine whether it is equilateral, isosceles, or scalene.

function checkTriangleType(side1, side2, side3){
    if(!Number.isFinite(side1) || !Number.isFinite(side2) || !Number.isFinite(side3)){
        return "Invalid input: please provide valid side lengths"
    }

    const validTriangle = (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1)

    if(validTriangle){
        if(side1 === side2 && side2 === side3) return "Equilateral Triangle"
        if(side1 === side2 || side1 === side3 || side3 === side2) return "Isosceles Triangle"
        else "Scalane Triangle"
    }
}

// Take marks (0–100) and print the corresponding grade (A/B/C/D/F). 


