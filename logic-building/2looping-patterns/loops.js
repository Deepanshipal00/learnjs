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