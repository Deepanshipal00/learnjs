// fundamentals of array

// Input n and take n integers into an array; print them.

function takeIntegersStoreIntoArray(n, ...nums){
    if(nums.length !== n){
         return `Expected ${n} integers, got ${nums.length}`
    }

    return nums
}

console.log(takeIntegersStoreIntoArray(5, 2, 3, 4, 5, 6))


// Find the sum of all elements in an array.

function sumOfElementsInArray(){
    const list = [2, 4, 5, 63, 2, 5, 5, 9, 20]

    if(list.length === 0) return 0
    let sum = 0

    for(let num of list){
        sum += num
    }

    return sum
}

console.log(sumOfElementsInArray())

// Find the average of array elements.

function averageOfElementsInArray(){
    const list = [2, 4, 5, 63, 2, 5, 5, 9, 20]
    if(list.length === 0) return 0

    let sum = 0

    for(let num of list){
       sum += num 
    }

    return sum / list.length
}

console.log(averageOfElementsInArray())


// Find the maximum element in an array.

function maxElementInArray(){
    const list = [2, 4, 5, 63, 2, 5, 5, 9, 20]

    if(list.length === 0) return 0

    let max = -Infinity

    for(let num of list){
        max = Math.max(max, num)
    }

    return max

}

console.log(maxElementInArray())

// Find the minimum element in an array.

function minElementInArray(){
    const list = [2, 4, 5, 63, 2, 5, 5, 9, 20]

    if(list.length === 0) return 0

    let min = Infinity

    for(let num of list){
        min = Math.min(min, num)
    }

    return min
}

// Count how many elements are positive, negative, or zero

function countIntegerTypes(){
    const list = [2, -4, 5, 63, 0, 5, -4, 9, 0, 60, -3, -1, -2]

    if(list.length === 0) return 0

    let positive = 0
    let negative = 0
    let zero = 0

    for(let num of list){
        if(num < 0){
        negative++
    } else if(num > 0){
        positive++
    } else {
        zero++
    }
    }

    return {positive, negative, zero}
}

console.log(countIntegerTypes())

// Count how many elements are even and odd.

function countEvenOddElementsInArray(){
    const list = [2, 4, 5, 63, 2, 5, 5, 9, 20]

    if(list.length === 0) return 0

    let even = 0
    let odd = 0

    for(let num of list){
        if(num % 2 === 0){
            even++
        }else{
            odd++
        }
    }

    return {even, odd}
}

console.log(countEvenOddElementsInArray())

// Find the index of the maximum element

 function indexOfMaxElement(){
    const list = [2, 4, 5, 63, 2, 5, 5, 9, 20]

    if(list.length === 0) return -1

    let max = list[0]
    let index = 0

    for(let i = 1; i < list.length; i++){
        if(list[i] > max){
            max = list[i]
            index = i
        }
    }

    return index
 }

 console.log(indexOfMaxElement())

//  Find the index of the minimum element.

function indexOfMinElement(){
    const list = [2, 4, 5, 63, 2, 5, 5, 9, 20]

    if(list.length === 0) return -1

    let min = list[0]
    let index = 0

    for(let i = 1; i < list.length; i++){
        if(list[i] < min){
            min = list[i]
            index = i
        }
    }

    return index
}

console.log(indexOfMinElement())

// Take n elements and print only those greater than a given value k

function printElementsGreaterThanK(n, k, ...nums){
    if(nums.length !== n) return `Expected ${n} integers, got ${nums.length}`

    let numsGreaterThanK = []

    for(let num of nums){
        if(num > k){
            numsGreaterThanK.push(num)
        }
    }

    return numsGreaterThanK
}

console.log(printElementsGreaterThanK(4, 50, 23, 67, 87, 33))


// Searching and counting logic

// Input an element x — check if it exists in the array.

function isElementExists(element){

    const list = [1, 2, 3, 4, 5, 6]
    let found = false

    for(let num of list){
        if(element === num){
            found = true
            break
        }
    }
    return found ? "Element Exists" : "Element Doesn't exists"
}

console.log(isElementExists(7))

// Count how many times a given element appears.

function countElementAppears(list, element){

     let count = 0

     for(let num of list){
        if(num === element) count++
     }

     return count

}

console.log(countElementAppears([11,2 , 3, 4, 3, 5], 3))

// frequency

function buildFrequencyMap(list){
    let freq = {}

    for(let num of list){
        freq[num] = (freq[num] || 0) + 1
    }

    return freq
}

console.log(buildFrequencyMap([1, 2, 2, 4, 3, 2, 4, 4,5]))

// Find the first occurrence of a given number

function findFirstOccurrenceOfNumber(list,element){

    for(let i = 0; i < list.length; i++){
        if(list[i] === element){
            return i
        }
    }

    return -1
}

console.log(findFirstOccurrenceOfNumber([1, 2, 3, 4, 3, 2, 1], 3))

// Find the last occurrence of a given number

function findLastOccurrenceOFNumber(list, element){

    for(let i = list.length - 1; i >= 0; i--){
        if(list[i] === element){
            return i
        }
    }

    return -1
}

console.log(findLastOccurrenceOFNumber([1, 2, 3, 1, 12, 1, 2, 1, 0], 1))


// Check if all elements in an array are unique.


function checkElementsAreUnique(list){
    const seen = new Set()

    for(let num of list){
        if(seen.has(num)){
            return false
        }
        seen.add(num)
    }

    return true
}

console.log(checkElementsAreUnique([1, 2, 3, 1, 4, 2, 4]))

// Find the sum of even elements only.


function sumOfEvenNumbers(list){
    if(!Array.isArray(list)) return 0
    let sum = 0

    for(let num of list){
        if(num % 2 === 0){
            sum += num
        }
    }

    return sum
}

console.log(sumOfEvenNumbers([1, 2, 3, 4, 5, 6]))

// Find the sum of odd elements only

function sumOfOddNumbers(list){
    if(!Array.isArray(list)) return 0

    let sum = 0

    for(let num of list){
        if(num % 2 !== 0){
            sum += num
        }
    }

    return sum
}

console.log(sumOfOddNumbers([1, 2, 3, 4, 5]))

// Find the count of prime numbers in the array

function countPrimeNumbers(list){
    if(!Array.isArray(list)) return 0

    let count = 0

    for(let num of list){

        if(num <= 1) continue
        let isPrime = true


        for(let i = 2; i <= Math.sqrt(num); i++){

            if(num % i === 0){
                isPrime = false
                break
            }

        }

        if(isPrime) count++

    }

    return count
}

console.log(countPrimeNumbers([3, 4, 5, 6, 7]))

// Count how many numbers are divisible by 3 and 5 both.


function countNumbersDivisibleBy3And5(list){
    if(!Array.isArray(list)) return 0

    let count = 0

    for(let num of list){
        if(num % 15 === 0){
            count++
        }
    }

    return count
}

// Count how many elements are perfect squares.

function countPerfectSquares(list){
    if(!Array.isArray(list)) return 0

    let count = 0

    for(let num of list){
        if(bum >= 0 && Number.isInteger(Math.sqrt(num))){
            count++
        }
    }

    return count
}


// Transformation and Manipulation
