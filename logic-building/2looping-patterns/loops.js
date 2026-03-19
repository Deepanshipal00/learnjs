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
    const sum = k ** k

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