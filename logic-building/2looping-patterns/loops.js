// Print numbers from 1 to 10.

const numOneToTen = []

for(let i = 1; i <= 10; i++){
    numOneToTen.push(i)
}

console.log(numOneToTen)

// Print all even numbers between 1 and 100.

const evenNumTill100 = []

for(let i = 2; i <= 100; i += 2){
    if(i % 2 === 0) evenNumTill100.push(i)
}

// Print all odd numbers between 1 and 100.

const oddNumTill100 = []

for(let i = 1; i <= 100; i += 2){
    if(i % 2 !== 0) oddNumTill100.push(i)
}

console.log(oddNumTill100)


// Print numbers from 10 down to 1.

const numsTenToOne = []

for(let i = 10; i > 0; i--){
    numsTenToOne.push(i)
}

console.log(numsTenToOne)

//  Print the table of a given number (n × 1 to n × 10).

function printTableOfNum(num){
    const tableOfNum = []
    
    for(let i = 1; i <= 10; i++){
        tableOfNum.push(num * i)
    }

    return tableOfNum

}

console.log(printTableOfNum(12))

// Print the sum of first n natural numbers.

function sumOfNaturalNumsTill(num){
    let sum = 0

    return sum = num * (num + 1)/2
}

// Print the sum of all even numbers up to n. 

function sumofAllEvens(num){
    const k = num / 2
    const sum = k * (k+1)

    return sum
}


// Print the sum of all odd numbers up to n.

function sumOfAllOdds(num){
    const k = num / 2
    const sum = k * k

    return sum
}

//  Print the factorial of a given number.

function factorialOfNum(num){
    if(num < 0) throw Error
    let factorial = 1

    for(let i = 1; i <= num; i++){
        factorial *= i
    }

    return factorial
}

// Print the product of digits of a given number.

function productOfDigits(num){
    if(num === 0) return 0
    let product = 1

    let temp = num

    while(temp > 0){
        const digit = temp % 10
        product *= digit
        temp = Math.floor(temp/10)
    }

    return product
}

console.log(productOfDigits(117))

// Number-based looping logic

// Count the number of digits in a given number.


function countDigitsInNum(num){
    let count = 0

    let temp = num
    while(temp > 0){
        count++
        temp = Math.floor(temp/10)
    }
    return count
}

console.log(countDigitsInNum(120))


// Print the reverse of a given number


function printReverseNum(num){
    let reverseNum = 0

    while(num > 0){
        reverseNum = (reverseNum * 10) + (num % 10)
        num = Math.floor(num/10)
    }
    return reverseNum;
}

console.log(printReverseNum(1234))

// Check if a number is a palindrome

function isPalindrome(num){
    let reverseNum = 0

    let temp = num
    while(temp > 0){
        reverseNum = (reverseNum * 10) + (temp % 10)
        temp = Math.floor(temp/10)
    }

    return reverseNum == num
}

console.log(isPalindrome(12321))


// Find the sum of digits of a number

function sumOfDigits(num){
    let sum = 0
    let temp = num

    while(temp > 0){
        sum += temp % 10
        temp = Math.floor(temp/10)
    }
    return sum
}

console.log(sumOfDigits(1234))

// Check if a number is armstrong number

function isArmstrongNumber(num){
    let count = num.toString().length
    let sum = 0

    let temp = num
    while(temp > 0){
        sum += (temp % 10) ** count
        temp = Math.floor(temp/10)
    }

    return sum == num
}

console.log(isArmstrongNumber(153))

// Check if a number is a perfect number

function isPerfectNumber(num){
    let sum = 0

    for(let i = 1; i <= num/2; i++){
        if(num % i === 0){
            sum += i
        }
    }
    return sum == num
}

console.log(isPerfectNumber(28))

// Print all prime numbers between 1 and 100

function printPrimeNums1To100(){
    let primeNumbers = []
    let count = 0

    for(let i = 2; i <= 100; i++){
        for(let j = 1; j <= i/2; j++){
            if(i % j == 0){
                count++
            }
        }
        if(count == 1) primeNumbers.push(i)
        count = 0
    }

    return primeNumbers
}

console.log(printPrimeNums1To100())


// Check if a number is prime or not.

function isPrime(num){
    let count = 0

    for(let i = 1; i <= num/2; i++){
        if(num % i == 0){
            count++
        }
    }

    return count == 1
}

console.log(isPrime(13))

// Print Fibonacci series up to n terms

 function printFibonacciSeries(n){
    let a = 0
    let b = 1
    let series =[]

    for(let i = 0; i < n; i++){
        series.push(a)

        let next = a + b
        a = b
        b = next
    }

    return series

 }

 console.log(printFibonacciSeries(5))

//  Print sum of first n terms of Fibonacci series.

function sumFibonacciNumbers(num){
    let a = 0
    let b = 1
    let sum = 0

    for(let i = 0; i < num; i++){
        sum += a

        let next = a + b;
        a = b
        b = next
    }

    return sum
}

console.log(sumFibonacciNumbers(5))


//  Mathamatical and Logical Patterns

// Print the square of a number form 1 to 10

function printSquare1To10(){
    let squares = []

    for(let i = 1; i <= 10; i++){
        squares.push(i ** 2)
    }

    return squares
}

console.log(printSquare1To10())

// Print the square of a number form 1 to 10

function printCubes1To10(){
    let cubes = []

    for(let i = 1; i <=10; i++){
        cubes.push(i ** 3)
    }

    return cubes
}

console.log(printCubes1To10())

// Print all number between a and b divisible by 7

function numbersBetweenDivisibleBy7(a, b){
    if(a > b) throw new Error("A should be lesser")

    let numbersDivisibleBy7 = []

    for(let i = a; i <= b; i++){
        if(i % 7 == 0) numbersDivisibleBy7.push(i)
    }

    return numbersDivisibleBy7
}

console.log(numbersBetweenDivisibleBy7(40, 60))

// Find HCF (GCD) of two numbers using loops

/*
Heighest common factor of two numbers 
8 - 1, 2, 4, 8
16 - 1, 2, 4, 8, 16
common - 1, 2, 4, 8 
largest - 8
*/

function numbersHCF(num1, num2){

    const num1Factors = []
    const num2Factors = []

    for(let i = 1; i <= num1; i++){
        if(num1 % i === 0) num1Factors.push(i)
    }

    for(let i = 1; i <= num2; i++){
        if(num2 % i === 0) num2Factors.push(i)
    }

    const common = num1Factors.filter(value => num2Factors.includes(value))

    return Math.max(...common)
    
}

// hcf(a, b) = hcf(b, a % b)
/*
HCF(18,12)
HCF(12,6)
HCF(6,0)
Answer = 6
*/

function numsHCF(num1, num2){
    while(num2 !== 0){
        let temp = num2
        num2 = num1 % num2
        num1 = temp
    }

    return num1
}

console.log(numsHCF(32, 12))

// Find LCM of two numbers using loops

/*
Factor1 
Factor2
common
multipy them

or find HCF and divide by multiplication of both numbers
*/

function findLCM(num1, num2){

    let a = num1
    let b = num2

      while(b !== 0){
        let temp = b
        b = a % b
        a = temp           
      }

    return (num1 * num2) / a
}

console.log(findLCM(12, 18))

// Print all factors of a given number

function numFactors(num){
    let factors = []

    for(let i = 1; i <= num; i++){
        if(num % i === 0) factors.push(i)
    }

    return factors
}

function factors(num){
    let factors = []

    for(let i = 1; i <= Math.sqrt(num); i++){
        if(num % i === 0){
            factors.push(i)
             if( i !== num/i){
                factors.push(num/i)
             }
        }
    }

    return factors.sort((a,b) => a-b)
}

console.log(factors(100))

// Sum of all factors of a number

function sumOfFactors(num){
    let sum = 0

    for(let i = 1; i <= Math.sqrt(num); i++){
        if(num % i === 0){
            sum += i

            if( i !== num / i){
                sum += num/i
            }
        }
    }

    return sum

}

console.log(sumOfFactors(100))

// Check if a number is a strong number
/*
Numbers
factorial
sum
*/

function isStrongNumber(num){
    let sum = 0;

    let temp = num
    while(temp > 0){
        let digit = temp % 10
        let factorial = 1
        for(let i = digit; i > 0; i--){
            factorial *= i
        }
        sum += factorial
        temp = Math.floor(temp/10)
    }

    return sum === num
}

console.log(isStrongNumber(145))


// Print first n terms of an arithmetic progression (a, d)

function printAP(a, d, n){
    let nums = []

    for(let i = 0; i < n; i++){
        nums.push(a + (i * d)) 
    }

    return nums
}

console.log(printAP(2, 3, 5))

function printGP(a, r, n){
    let nums = []

    for(i = 0; i < n; i++){
        nums.push(a * (r ** i))
    }

    return nums
}

console.log(printGP(2, 3, 5))

// Star Patterns 

// Print n stars on the same line

function printNStars(n){
    let stars = ""
    for(let i = 1; i <= n; i++){
        stars += "*"
    }

    return stars
}

// console.log(printNStars(10))

// Print Square of Stars (n x n Stars)

function printSquareOfStars(n){
    for(let i = 1; i <= n; i++){
        let row = ""
        for(let j = 1; j <= n; j++){
            row += "*"
        }
        console.log(row)
    }
}

printSquareOfStars(5)

// Print an increasing Triangle of stars

function increasingTriangle(n){
    for(let i = 1; i <= n; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += "*"
        }
        console.log(row)
    }
}

increasingTriangle(5)

function increasingRightTriangle(n){
    for(let i = 1; i <= n; i++){
        let row = ""

        for(let j = n-i; j >= 1; j--){
            row += " "
        }

        for(let k = 1; k <= i; k++){
            row += "*"
        }

        console.log(row)
    }
}

// increasingRightTriangle(6)

//  Print Stars in Even Numbers (2, 4, 6, 8, 10)

function printEvenNumStars(limit){

    for(let i = 2; i <= limit; i += 2){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += "*"
        }
        console.log(row)
    }
}

printEvenNumStars(10)

function printOddNumStars(limit){

    for(let i = 1; i <= limit; i += 2){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += "*"
        }
        console.log(row)
    }
}

printOddNumStars(11)

function centeredPyramid(limit){
    for(let i = 0; i < limit; i++){
        let row = ""
        for(let j = limit - 1 - i; j > 0; j--){
            row += " "
        }
        for(let k = 1; k <= 2*i + 1; k++){
            row += "*"
        }

        console.log(row)
    }
}

centeredPyramid(5)

function starAndBPyramid(limit){
    for(let i = 0; i < limit; i++){
        let row = ""
        for(let j = limit - 1 - i; j > 0; j--){
            row += "b"
        }
        for(let k = 1; k <= 2*i + 1; k++){
            if(k % 2 == 0){
                row += "b"
            }
            else row += "*"
        }
        console.log(row)
    }
}

starAndBPyramid(5)

function starAndSpacePyramid(limit){
    for(let i = 0; i < limit; i++){
        let row = ""
        for(let j = limit - 1 - i; j > 0; j--){
            row += " "
        }
        for(let k = 1; k <= 2*i + 1; k++){
            if(k % 2 == 0){
                row += " "
            }
            else row += "*"
        }
        console.log(row)
    }
}

function numsIncreasingSeqPyramid(limit){
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += j
        }
        console.log(row)
    }
}

numsIncreasingSeqPyramid(5)

function numsRepetedSeqPyramid(limit){
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += i
        }

        console.log(row)
    }
}

numsRepetedSeqPyramid(5)

function numsSeqPyramid(limit){
    let num = 1
    for(let i = 1; i <= limit; i++){
        row = ""
        for(let j = 1; j <= i; j++){
            row += num + " "
            num++
        }
        console.log(row)
    }
}

numsSeqPyramid(5)

function nums9SeqPyramid(limit){
    let num = 1
    for(let i = 1; i <= limit; i++){
        row = ""
        for(let j = 1; j <= i; j++){
            row += num % 10 + " "
            num++
        }
        console.log(row)
    }
}

nums9SeqPyramid(7)

function binaryPyramid(limit){
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += (i + j) % 2 + " "
        }
        console.log(row)
    }
}

binaryPyramid(5)

function alphabetTriangle(limit){
    let alphabet = "A"
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += alphabet + " "
            alphabet = String.fromCharCode(alphabet.charCodeAt(0) + 1)
        }
        console.log(row)
    }
}

alphabetTriangle(5)

function repeatAlphabetTriangle(limit){
    let alphabet = "A"
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += alphabet + " "
        }
        alphabet = String.fromCharCode(alphabet.charCodeAt(0) + 1)
        console.log(row)
    }
}

repeatAlphabetTriangle(5)


function alphabetSeqTriangle(limit){
    for(let i = 1; i <= limit; i++){
        let alphabet = "A"
        let row = ""
        for(let j = 1; j <= i; j++){
            row += alphabet + " "
            alphabet = String.fromCharCode(alphabet.charCodeAt(0) + 1)   
        }
        console.log(row)
    }
}

alphabetSeqTriangle(5)

function alphabetPyramid(limit){
    let alphabet = "A"
    for(let i = 0; i < limit; i++){
        let row = ""
        for(let j = limit - 1 - i; j > 0; j--){
            row += " "
        }
        for(let k = 1; k <= 2*i + 1; k++){
            row += alphabet
            alphabet = String.fromCharCode(alphabet.charCodeAt(0) + 1)  
        }
        console.log(row)
    }
}

alphabetPyramid(5)

function numbersTriangle(limit){
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += j
        }
        console.log(row)
    }
}

numbersTriangle(5)

function numbersPyramid(limit){
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= limit-i; j++){
            row += " "
        }

        for(let j = 1; j <= i ; j++){
            row += j
        }

        for(let j = i - 1; j >= 1; j--){
            row += j
        }

        console.log(row)
    }
}

numbersPyramid(5)

function pyramid1(limit){
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += "*"
        }
        console.log(row)
    }

    for(let i = 1; i <= limit - 1; i++){
        let row = ""
        for(let j = limit - i; j >= 1; j--){
            row += "*"
        }
        console.log(row)
    }
}

pyramid1(5)

function pyramid2(limit){
    for(let i = 1; i <= limit; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += "*"
        }
        console.log(row)
    }

    for(let i = 0; i < limit; i++){
        let row = ""
        for(let j = limit - i; j >= 1; j--){
            row += "*"
        }
        console.log(row)
    }

}

pyramid2(5)

function diamond(limit){
    // first half

    for(let i = 0; i < limit; i++){
        let row = ""
        for(let j = limit - i - 1; j >= 1; j--){
            row += " "
        }
        for(let j = 1; j <= 2*i + 1; j++){
            row += "*"
        }
        console.log(row)
    }

    // sencond half

    for(let i = limit -1; i >= 1; i--){
        let row = ""
        for(let j = limit; j > i; j--){
            row += " "
        }
        for(let j = 1; j <= (2*i - 1); j++){
            row += "*"
        }
        console.log(row)
    }

}

diamond(5)

function numPatternPyramid(limit){
    for(let i = 1; i <= limit; i++){
        // spaces
        let row = ""
        for(let j = limit - i; j >= 1; j--){
            row += " "
        }

        for(let j = 5; j > 5 - i; j--){
            row += j
        }

        for(let j = 5 - i + 1; j <= 5; j++){
            row += j
        }
        console.log(row)
    }
}

numPatternPyramid(5)


// Print all numbers whose sum of digits is even (1–100)

function numsOfEvenSumDigits(){
    let num = []

    for(let i = 1; i <= 100; i++){
        let temp = i;
        let sum = 0
        while(temp > 0){
            let digit = temp % 10
            sum += digit
            temp = Math.floor(temp/10)
        }
        if (sum % 2 === 0 ) num.push(i)
    }

    return num
}


console.log(numsOfEvenSumDigits())


// Count how many numbers between 1–500 are divisible by 7 but not by 5.

function numDivideBy7ButNotBy5(){
    let count = 0

    for(let i = 7; i <= 500; i += 7){
        if(i % 5 !== 0) count++
    }

    return count
}

console.log(numDivideBy7ButNotBy5())

// Print all numbers that are palindromes between 1–500.

function palindromes(){
    let palindromes = []

    for(let i = 1; i <= 500; i++){
        let temp = i
        let reverse = 0
        while(temp > 0){
            reverse = (reverse * 10) + (temp % 10)
            temp = Math.floor(temp/10)
        }
        if(reverse === i) palindromes.push(i)
    }

    return palindromes
}

console.log(palindromes())

// Print numbers between 1–100 whose digits add up to a multiple of 3.

function digitsSumMulipleOF3(){
    let numbers = []

    for(let i = 1; i <= 100; i++){
        let sum = 0
        let temp = i
        while(temp > 0){
            let digit = temp % 10
            sum += digit
            temp = Math.floor(temp/10)
        }
        if(sum % 3 === 0) numbers.push(i)
    }

    return numbers
}

console.log(digitsSumMulipleOF3())

// Find the smallest and largest digit in a given number.

function findSmallestAndLargest(num){
    let largest = -Infinity
    let smallest = Infinity

    while(num > 0){
        let digit = num % 10

        largest = Math.max(largest, digit)
        smallest = Math.min(smallest, digit)
        
        num = Math.floor(num/10)
    }

    return {largest, smallest}
}

console.log(findSmallestAndLargest(2483))

// Print all numbers from 1–n whose binary representation has an even number of 1s.


function printNumbersWithEvenBinaryOnes(n){
    let numbers = []
    for(let i = 1; i <= n; i++){
        let count = 0
        let temp = i
        while(temp > 0){
            if(temp % 2 === 1) count++
            temp = Math.floor(temp/2)
        }
        if(count % 2 === 0) numbers.push(i)
    }

    return numbers
}

console.log(printNumbersWithEvenBinaryOnes(24))

// Print a pattern where each row i prints i*i.

/*
1
4 4
9 9 9
16 16 16 16
25 25 25 25 25
*/

function printNumberSquarePattern(num){
    for(let i = 1; i <= num; i++){
        let row = ""
        for(let j = 1; j <= i; j++){
            row += i*i + " "
        }
        console.log(row)
    }
}

printNumberSquarePattern(5)

// Print factorial of each number from 1 to n.


function printNumbersFactorial(num){
    let factorials = []
    for(let i = 1; i <= num; i++){
        let factorial = 1
        for(let j = i; j >= 1; j--){
            factorial *= j
        }
        factorials.push(factorial)
    }
    return factorials
}

console.log(printNumbersFactorial(5))

// Print the sum of all odd digits and even digits separately in a number

function seperateSumOfOddAndEvenDigitsInNum(num){
    let oddSum = 0
    let evenSum = 0

    while(num > 0){
        let digit = num % 10
        if(digit % 2 === 0){
            evenSum += digit
        } else{
            oddSum += digit
        }
        num = Math.floor(num/10)
    }
    return {oddSum, evenSum}
}

console.log(seperateSumOfOddAndEvenDigitsInNum(2345))

// Take 5 numbers as input. If the user enters 0, skip it using continue. At the end, print
// the sum of all non-zero numbers entered.

function printSumOfNumbers(...numbers){
    if(numbers.length !== 5){
        return "Please enter exactly 5 numbers"
    }
    
    let sum = 0

    for(let num of numbers){
        if(num === 0 ) continue
        sum += num
    }

    return sum
}

console.log(printSumOfNumbers(11, 2, 3, 4, 0))
