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

    if (num1 > num2) {
        return num1 > num3 ? `${num1} is larger` : `${num3} is larger`;
    }
    else {
        return num2 > num3 ? `${num2} is larger` : `${num3} is larger`;
    }
}

console.log(largerofThree(4, 3, 4))


// Take a temperature value and print “Cold”, “Warm”, or “Hot” using range conditions.

/*
validate the value as integer
if val <= 10 it means cold, if val <= 30 it means warm, else hot
*/

function temperature(val) {
    if (!Number.isInteger(val)) {
        return "Invalid input: please give a valid"
    }

    if (val <= 10) return "Cold"
    if (val <= 30) return "Warm"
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

function isVowelOrConsonant(input) {
    if (typeof input !== "string") return "Invalid input: please provide a string character"

    const char = input.trim().toLowerCase();

    if (char.length !== 1) return "Please provide a single character"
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

function checkCharType(input) {
    if (typeof input !== "string" || input.length !== 1) {
        return "Invalid input: please provide a single character"
    }

    if (/[a-z]/.test(input)) return "Lowercase character"
    if (/[A-Z]/.test(input)) return "Uppercase character"
    if (/[0-9]/.test(input)) return "Digit"
    return "Special Character"
}

// Nested If & Multiple Conditions 

// 1. Take three sides and check if they form a valid triangle.

/*
check all the side are integers
apply conditions - side1 + side2 > side3 && side2 + side3 > side1 && side1 + side3 > side2
true - Triangle is valid | False - Triangle is not valid
*/

function isValidTriangle(side1, side2, side3) {
    if (!Number.isFinite(side1) || !Number.isFinite(side2) || !Number.isFinite(side3)) {
        return "Invalid input: please provide valid side lengths"
    }

    return (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1)
        ? "Valid Triangle" : "Invalid Triangle"
}

// If the sides form a valid triangle, determine whether it is equilateral, isosceles, or scalene.

function checkTriangleType(side1, side2, side3) {
    if (!Number.isFinite(side1) || !Number.isFinite(side2) || !Number.isFinite(side3)) {
        return "Invalid input: please provide valid side lengths"
    }

    const validTriangle = (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1)

    if (validTriangle) {
        if (side1 === side2 && side2 === side3) return "Equilateral Triangle"
        if (side1 === side2 || side1 === side3 || side3 === side2) return "Isosceles Triangle"
        return "Scalene Triangle"
    }
}

// Take marks (0–100) and print the corresponding grade (A/B/C/D/F). 

/*
take the input as num
validate that num as an integer, number should not be less than zero or greater than 100
num >= 85 - A, num >= 70 - B num >= 55 - C, num >= 40 - D, else F
*/

function marksGrade(marks) {
    if (!Number.isInteger(marks) || marks < 0 || marks > 100) {
        return "Invalid input: please give valid marks"
    }

    if (marks >= 85) return "A"
    if (marks >= 70) return "B"
    if (marks >= 55) return "C"
    if (marks >= 40) return "D"
    else return "F"
}

// Check if one of two given numbers is a multiple of the other.

/*
take two input as number
validate them as integers
if a % b == 0 - a is multiple of b
if b % a == 0 - b is multiple of a
else they are not multiple of each other
 */

function isNumsAreMultiple(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b)) {
        return "Invalid Input"
    }

    if (a % b === 0) return `${a} is multiple of ${b}`
    if (b % a === 0) return `${b} is multiple of ${a}`
    return "Given numbers are not multiple of each other"
}

// Take the hour of the day (0–23) and print “Good Morning”, “Good Afternoon”, “Good Evening”, or “Good Night”

/*
take input as time - validate as integer and input < 0 or input > 23 
4 - 12 morning
13 - 17 afternoon
18 - 20 evening
20 - 23 night
*/

function greetTime(time) {
    if (!Number.isInteger(time)) return "Invalid input"
    if (time < 0 || time > 23) return "Time must be in between 0 to 23"

    if (time >= 4 && time <= 12)
        return "Good Morning"

    if (time >= 13 && time <= 17)
        return "Good Afternoon"

    if (time >= 18 && time <= 20)
        return "Good Evening"

    return "Good Night"
}

//  Check voting eligibility for a given age (18+).
/*

*/

function isEligibleToVote(age) {
    if (!Number.isInteger(age) || age < 0) return "Invalid Input"

    if (age >= 18) return "Eligible to vote"
    return "Not eligible to vote"
}

// Take two numbers and determine whether both are even, both are odd, or one is even and one is odd. 
/*
Take two num - validate them as integers
a % 2 === 0 && b % 2 === 0 - both are even, a % 2 === 0 || b % 2 === 0 - one is even and one is odd else both are odd
*/

function findEvenAndOdd(a, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b)) return "Invalid input"

    if (a % 2 === 0 && b % 2 === 0) return "Both are even"
    if (a % 2 === 0 || b % 2 === 0) return "One is even and one is odd"
    return "Both are odd"
}

// Take an alphabet character and check if it lies between ‘a’ and ‘m’ or ‘n’ and ‘z’.

/*
validate as a string
lowercase and trim
char length must be 1
/[a-m]/.test(char) - char lies between a and m
/[n-z]/.test(char) - char lies between n and z
*/
function checkAlphabetPlacement(input) {
    if (typeof input !== "string") return "Invalid input"

    const char = input.trim().toLowerCase()

    if (!/[a-z]/.test(char)) return "Invalid alphabet"

    if (char.length !== 1) return "Please provide single alphabet"

    if (/[a-m]/.test(char)) return "Alphabet lies between a and m"
    return "Alphabet lies between m and z"
}

// Take a day number (1–7) and print the corresponding day name.

function findDayByNum(num) {
    if (!Number.isInteger(num)) return "Invalid input"
    if (num < 1 || num > 7) return "Number must be in between 1 to 7"

    switch (num) {
        case 1: return "Monday"
        case 2: return "Tuesday"
        case 3: return "Wednesday"
        case 4: return "Thursday"
        case 5: return "Friday"
        case 6: return "Saturday"
        case 7: return "Sunday"

    }
}

//  Take a month number (1–12) and print the number of days in that month 

function findMonthByNum(num) {
    if (!Number.isInteger(num)) return "Invalid input"
    if (num < 1 || num > 12) return "Number must be in between 1 to 12"

    switch (num) {
        case 1: return "January"
        case 2: return "February"
        case 3: return "March"
        case 4: return "April"
        case 5: return "May"
        case 6: return "June"
        case 7: return "July"
        case 8: return "August"
        case 9: return "September"
        case 10: return "October"
        case 11: return "November"
        case 12: return "December"
    }
}


// Math and Number Logic

// Take a 3-digit number and check if all digits are distinct. 
/*
Validate the num as integer, num < 100 || num >> 999 - Invalid, not in three digit
num1 = num / 100, num2  = (num % 100) /10, num3 = num % 10
num1 !== num2 && num2 !== num3 && num3 !== num1 if all of them are true - distinct otherwise non distinct
*/

function isNumDistinct(num){
    if(!Number.isInteger(num)) return "Invalid input: Give a valid number"

    const number = Math.abs(num)

    if(number < 100 || number > 999) return "Please provide three digit number"

    const num1 = Math.floor(number / 100)
    const num2 = Math.floor((number % 100) / 10)
    const num3 = number % 10

    if(num1 === num2 && num2 === num3) return "Digits are Equal"

    if(num1 !== num2 && num2 !== num3 && num3 !== num1) return "Distinct digits"
    return "Not distinct digits"
}

// console.log(isNumDistinct(343))

// Take a 3-digit number and determine if the middle digit is the largest, smallest, or neither.

/*
Validate the num as integer, num < 100 || num >> 999 - Invalid, not in three digit
num1 = num / 100, num2  = (num % 100) /10, num3 = num % 10
if num2 > num1 && num2 > num3 return "Largest"
if num2 < num1 && num2 < num3 return "Smallest"
return "Neither Smallest or Largest"
*/

function compareMiddleDigits(num){
    if(!Number.isInteger(num)) return "Invalid input: Give a valid number"
    
    const number = Math.abs(num)

    if(number < 100 || number > 999) return "Please provide three digit number"

    const num1 = Math.floor(number / 100)
    const num2 = Math.floor((number % 100) / 10)
    const num3 = number % 10

    if (num2 > num1 && num2 > num3) return "Largest"
    if(num2 < num1 &&  num2 < num3) return "Smallest"
    return "Neither Smallest or Largest"
}

// Take a 4-digit number and check if the first and last digits are equal. 
/*
Validate the num as integer, num < 1000 || num >> 9999 - Invalid, not in four digit
num1 = num / 1000, num2  = (num % 1000) /100, num3 = ((num % 1000) % 100) / 10 num4 = num % 10
num1 === num4 return "Equal" return "Not equal"
*/

function compareFirstLastDigits(num){
    if(!Number.isInteger(num)) return "Invalid input: Give a valid number"
    
    const number = Math.abs(num)

    if(number < 1000 || number > 9999) return "Please provide four digit number"

    const num1 = Math.floor(number / 1000)
    const num4 = number % 10

    if(num1 === num4) return "Equal"
    return "Not Equal"
}

// Check whether a given integer is single-digit, double-digit, or multi-digit
/*
Validate num as integer, number < 10 "Single digit", number < 100 - double digit, multi digit
*/

function findDigitCount(num){
    if(!Number.isInteger(num)) return "Invalid input: Give a valid number"
    
    const number = Math.abs(num)

    if(number < 10) return "Single Digit"
    if(number < 100) return "Double Digit"
    return "Multiple Digit"
}


// Check if a number is a multiple of 7 or ends with 7

function isMultipleOrEndsWith7(num){
    if(!Number.isInteger(num)) return "Invalid input: Give a valid number"
    
    const number = Math.abs(num)

    if(num % 7 === 0 && num % 10 === 7) return "Multiple of 7 and ends with 7"
    if(number % 7 === 0) return "Multiple of 7"
    if(number % 10 === 7) return "Ends with 7"
    return "Number is not related to 7"
}

// Take coordinates (x, y) and determine which quadrant the point lies in.

/*
take two coordinates and validate them as integer
check non zero digit x === 0 || y === 0 - please input non zero numbers
if(x > 0 && y > 0) "1st Quadrant"
if(x < 0 && y > 0) "2nd Quadrant"
if(x < 0 && y < 0) "3rd Quadrant"
if(x > 0 && y < 0) "4th Quadrant"
*/

function findQuadrantByCoordinates(x, y){
    if(!Number.isInteger(x) || !Number.isInteger(y)) return "Invalid Input: please provide valid coordinates"
    if(x === 0 || y === 0) return "Please give non zero numbers"

    if(x > 0 && y > 0) return "1st Quadrant"
    if(x < 0 && y > 0) return "2nd Quadrant"
    if(x < 0 && y < 0) return "3rd Quadrant"
    if(x > 0 && y < 0) return "4th Quadrant"
}

// Check if an amount can be evenly divided into 2000, 500, and 100 currency notes.

function isAmountEvenlyDivided(amount){
    if(!Number.isInteger(amount) || amount <= 0) return "Invalid input: please provide valid amount"

    if(amount % 100 === 0) return "Amount can be evenly divided using 2000, 500, and 100 notes."
    return "Amount can't be evenly divided using given notes"
}

// Check if a number lies within the range [100, 999]

function checkNumRange(num){
    if(!Number.isInteger(num)) return "Invalid Input"

    if(num > 99 && num < 1000) return "Number lies within the range [100, 999]"
    return "Number does not lie within the range [100, 999]"
}


// Take two angles of a triangle and compute the third angle.

/*
take two angles - validate as integers , greater than zero
const angle3 = 180 - (angle1 + angle2)
return angle3
*/

function findAngle3(angle1, angle2){
    if(!Number.isInteger(angle1) || !Number.isInteger(angle2)) return "Invalid input"
    if(angle1 <= 0 || angle2 <= 0) return "Please provide valid angle"

    if(angle1 + angle2 >= 180) return "Invalid triangle"

    const angle3 = 180 - (angle1 + angle2)
    return angle3
}

// Check whether a number is a perfect square (look for solution)

function isPerfectSquare(num){
    if(!Number.isInteger(num) || num < 0) return "Invalid input"

    let left = 1
    let right = num

    while (left <= right){
        let mid = Math.floor((left + right) / 2);
        let square = mid * mid;

        if (square === num) return true;
        if (square < num) left = mid + 1;
        else right = mid - 1;
    }

    return false;
}

console.log(isPerfectSquare(4))


// Logical and compound statements

// Take a character and check if it is a letter, a digit, or neither. 

function isCharLetterDigit(input){
    if(typeof input !== "string" || input.length !== 1) return "INVALID"

    if (/[a-zA-Z]/.test(input)) return "LETTER"
    if(/[0-9]/.test(input)) return "DIGIT"
    return "NEITHER"
}

// Take a number and print “Fizz” if divisible by 3, “Buzz” if divisible by 5, and “FizzBuzz” if divisible by both. 

function printFizzBuzz(num){
    if(num % 3 === 0 && num % 5 === 0) return "FIZZBUZZ"
    if(num % 3 === 0) return "FIZZ"
    if(num % 5 === 0) return "BUZZ"
    return num
}

// Take three numbers and print the median value (neither maximum nor minimum).

/*
check value equality
find min and max
number should not be max and min - median
*/ 

function findMedianValue(num1, num2, num3){
    if(num1 === num2 || num2 === num3 || num1 === num3) return "Numbers are Equal: Provide distinct numbers"

   const min = Math.min(num1, num2, num3);
   const max = Math.max(num1, num2, num3);

   return num1 + num2 + num3 - min - max
}

// Take 24-hour time (hours and minutes) and print whether it is AM or PM.
/*
hours and minutes (24 hour time) - take an input

*/

function getMeridian(hours, min){
    if(hours < 0 || hours > 23) return "Invalid input: hours should be in range of 0-23"
    if(min < 0 || min > 59) return "Invalid input: minutes should be in range of 0-59"

    if(hours < 12) return "AM"
    return "PM"
}

// Take income and age, and check if eligible for tax (age > 18 and income > 5 L).

function isEligibleForTax(income, age){
    if(age < 0 || income < 0) return "Invalid input: please provide valid age and income"

    if(age > 18 && income > 500000) return "ELIGIBLE"
    return "NOT ELIGIBLE"
}

// Take two numbers and check if both are positive and their sum is less than 100.

function isNumsPositiveLessThan100(num1, num2){
    const isPositive = num1 > 0 && num2 > 0
    const lessThan100 = (num1 + num2) < 100
    
    if(isPositive && lessThan100) return true
    return false
}

// Take a single digit (0–9) and print its word form (“Zero” to “Nine”). 

function converDigitintoWord(num){
    if(num < 0 || num > 9) return "Invalid input: number range must be 0-9"

    const words = ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"]

    return words[num]   
}

//  Take a weekday number (1–7) and determine if it is a weekday or weekend. 

function isWeekdayOrWeekend(num){
    if(num < 1 || num > 7) return "Invalid input: number range must be 1-7"

    if(num < 6) return "WEEKDAY"
    return "WEEKEND"
}

// Take electricity units consumed and calculate the bill as per slabs (using if-else).

function calculateElectricityBill(units){

    let bill = 0

    if(units <= 100)
        bill = units * 5
    else if (units <= 200)
        bill = (100 * 5) + (units - 100) * 7
    else 
        bill = (100 * 5) + (100 * 7) + (units - 200) * 10
    
    return bill
}

//  Take a password string and check basic rules (length ≥ 8 and contains at least one digit).

function isPasswordValid(password){
    if(password.length < 8) return false
    return /\d/.test(password) 
}

//  Creative / Tricky Logical Scenarios

// Take coordinates (x, y) and check if the point lies on the X-axis, Y-axis, or at the origin. 

function checkAxisPosition(x, y){
    if(x === 0 && y === 0) return "ORIGIN"
    if(x === 0) return "Y-axis"
    if(y === 0) return "X-axis"
    return "QUADRANT"
}

// Take three numbers and check if they can form a Pythagorean triplet.
/*
number should be distinct and greater than 0
*/

function isPythagoreanTriplet(num1, num2, num3){
    if(num1 < 1 || num2 < 1 || num3 < 1) throw new Error("Sides should be greater that 0");

    if(num1 === num2 || num2 === num3 || num3 === num1) throw new Error("Sides should not be equal")

    const largest = Math.max(num1, num2, num3)
    
    if(largest ** 2 === ((num1 ** 2) + (num2 ** 2) + (num3 ** 2)) - largest ** 2 )
        return true
    return false
}

// Take day and month and check if it forms a valid calendar date (ignoring leap years). 

function isValidCalendarDate(day, month){
    if(day < 1 || day > 31) throw new Error("Invalid day")

    const monthName = month.toLowerCase()
    
    const days = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    const months = ['january', 'february', 'march','april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
    const monthIndex = months.indexOf(monthName)
    
    if(!months.includes(monthName)) throw new Error("Invalid Month")
    return day <= days[monthIndex]
}

// Take time (hours and minutes) and print the smaller angle between the hour and minute hands

function clockHandsAngle(hours, min){
    if(hours < 1 || hours > 12) throw new Error("Invalid Hour")
    if(min < 0 || min > 59) throw new Error("Invalid Minutes")
    
    const hourAngle = (hours % 12) * 30 + min * 0.5
    const minAngle = min * 6

    const angle = Math.abs(hourAngle - minAngle)

    return Math.min(angle, 360 - angle)
}

console.log(clockHandsAngle(11, 30));

//  Take three numbers and check if they are in arithmetic progression.


function isArithmeticProgression(num1, num2, num3){
    return 2 * num2 === num3 + num1
}

//  Take three numbers and check if they are in geometric progression. 

function isGeometricProgression(num1, num2, num3){
    return num2 ** 2  === num1 * num3
}

// Take a 3-digit number and check if the sum of the first and last digit equals the middle digit.

function isMidEqualsToFirstLast(num){
    if(num < 100 || num > 999) throw new Error("Invalid input: provide three digit number")
    
    const digit1 = Math.floor(num/100)
    const digit2 = Math.floor((num%100)/10)
    const digit3 = num % 10

    return digit2 === digit1 + digit3
    
}


// Take an integer (1–9999) and check if the sum of its digits is greater than the product of its digits. 

function isSumGreaterThanProduct(num){
    if(num < 1 || num > 10000) throw new Error("Invalid input: numbers range must be 1 - 9999")

    let sum = 0
    let product = 1

    let temp = num

    while (temp > 0){
        const digit = temp % 10
        sum += digit
        product *= digit
        temp = Math.floor(temp/10)
    }

    return sum > product
}

// Take two dates (day and month) and determine which one comes first in the calendar.

function whichDateComesFirst(day1, month1, day2, month2){
    if(day1 < 1 || day1 > 31 || day2 < 1 || day2 > 31) throw new Error("Invalid day")

    month1 = month1.toLowerCase()
    month2 = month2.toLowerCase()
    
    const days = [31,28,31,30,31,30,31,31,30,31,30,31]
    const months = ['january', 'february', 'march','april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']

    const m1 = months.indexOf(month1)
    const m2 = months.indexOf(month2)

    if(m1 === -1 || m2 === -1) throw new Error("Invalid Month")
    if(day1 < 1 || day1 > days[m1] || day2 < 1 || day2 > days[m2]) throw new Error("Invalid Day")

    if(m1 !== m2){
        return m1 < m2 ? `${day1} ${month1}` : `${day2} ${month2}`
    }
    else{
        return day1 < day2 ? `${day1} ${month1}` : `${day2} ${month2}`
    }
}

console.log(whichDateComesFirst(12, "january", 30, "january"))


//  Take a year and print the corresponding century (e.g., “19th century”, “20th century”)

function findCenturyByYear(year){
    if(year < 1000 || year > 9999) throw new Error("Invalid Year")

    const century = Math.ceil(year / 100)

    return `${century}th Century`
}