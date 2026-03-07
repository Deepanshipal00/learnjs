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

