// fundamentals of array

// Input n and take n integers into an array; print them.

function takeIntegersStoreIntoArray(n, ...nums){
    if(nums.length !== n){
         return `Expected ${n} integers, got ${nums.length}`
    }

    return nums
}

// console.log(takeIntegersStoreIntoArray(5, 2, 3, 4, 5, 6))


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

// console.log(sumOfElementsInArray())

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

// console.log(averageOfElementsInArray())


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

// console.log(maxElementInArray())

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

// console.log(countIntegerTypes())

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

// console.log(countEvenOddElementsInArray())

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

//  console.log(indexOfMaxElement())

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

// console.log(indexOfMinElement())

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

// console.log(printElementsGreaterThanK(4, 50, 23, 67, 87, 33))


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

// console.log(isElementExists(7))

// Count how many times a given element appears.

function countElementAppears(list, element){

     let count = 0

     for(let num of list){
        if(num === element) count++
     }

     return count

}

// console.log(countElementAppears([11,2 , 3, 4, 3, 5], 3))

// frequency

function buildFrequencyMap(list){
    let freq = {}

    for(let num of list){
        freq[num] = (freq[num] || 0) + 1
    }

    return freq
}

// console.log(buildFrequencyMap([1, 2, 2, 4, 3, 2, 4, 4,5]))

// Find the first occurrence of a given number

function findFirstOccurrenceOfNumber(list,element){

    for(let i = 0; i < list.length; i++){
        if(list[i] === element){
            return i
        }
    }

    return -1
}

// console.log(findFirstOccurrenceOfNumber([1, 2, 3, 4, 3, 2, 1], 3))

// Find the last occurrence of a given number

function findLastOccurrenceOFNumber(list, element){

    for(let i = list.length - 1; i >= 0; i--){
        if(list[i] === element){
            return i
        }
    }

    return -1
}

// console.log(findLastOccurrenceOFNumber([1, 2, 3, 1, 12, 1, 2, 1, 0], 1))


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

// console.log(checkElementsAreUnique([1, 2, 3, 1, 4, 2, 4]))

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

// console.log(sumOfEvenNumbers([1, 2, 3, 4, 5, 6]))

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

// console.log(sumOfOddNumbers([1, 2, 3, 4, 5]))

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

// console.log(countPrimeNumbers([3, 4, 5, 6, 7]))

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

// Create a new array containing squares of all numbers

function createArrayContainSquares(...nums){
    return nums
    .filter(num => typeof num === "number")
    .map(num => num ** 2)
}

// console.log(createArrayContainSquares(1, 2, 3, 4))

// Create a new array containing only even elements.

function filterEvenNumbers(...nums){
    return nums
    .filter(num => Number.isFinite(num) && num % 2 === 0)
}

// console.log(filterEvenNumbers(1, 2, 3, 4))

// Replace every negative number with 0.

function replaceNegativeWithZero(...nums){
    return nums
    .map(num => num < 0 ? 0 : num)
    
}

// console.log(replaceNegativeWithZero(1, -1, 0, 2, 1, -2))

// Replace all even numbers with 1 and odd numbers with 0

function replaceEvenAndOddWithBinary(...nums){
    return nums
    .map(num => (Number.isInteger(num)) ? (num % 2 === 0? 1 : 0) : num)
}

// console.log(replaceEvenAndOddWithBinary(1, "a", 2, 3, 4))


// Swap the first and last elements of the array.

function swapFirstAndLastElements(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be an array")
    }
    
    if(list.length <= 1) return list
    const newList = [...list];

    [newList[0], newList[newList.length -1]] = [newList[newList.length -1], newList[0]];

    return newList
}

// console.log(swapFirstAndLastElements([1, 2, 3, 4]))

// Reverse an Array

function reverseArray(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be an array")
    }
    
    if(list.length <= 1) return [...list]
    const newList = new Array(list.length)

    for(let i = 0; i < list.length; i++){
        newList[i] = list[list.length - 1 -i]
    }

    return newList
}

// console.log(reverseArray([1, 2, 3, 4]))

// Rotate an array by one position to the left.

function rotateArrayLeftByFirstIndex(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be an array")
    }
    
    if(list.length <= 1) return [...list]
    const first = list[0]

    for(let i = 0; i < list.length - 1; i++){
        list[i] = list[i + 1]
    }
    list[list.length - 1] = first

    return list
}

console.log(rotateArrayLeftByFirstIndex([1, 2, 3, 4]))

function rotateArrayRightByLastIndex(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be an array")
    }
    if(list.length <= 1) return [...list]

    const newList = new Array(list.length)

    for(let i = 1; i < list.length; i++){
        newList[i] = list[i - 1]
    } 

    newList[0] = list[list.length - 1]

    return newList

}

console.log(rotateArrayRightByLastIndex([1, 2, 3, 4]))

// Swap alternate elements (1st ↔ 2nd, 3rd ↔ 4th, etc.).


function swapAlternateElements(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be an array")
    }

    if(list.length <= 1) return [...list]

    for(let i = 0; i < list.length - 1; i += 2){
        let temp = list[i]
        list[i] = list[i + 1]
        list[i + 1] = temp
    }

    return list
}

console.log(swapAlternateElements([1, 2, 3, 4, 5]))

// Copy one array to another manually

function createAnotherArray(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be an array")
    }

    if(list.length <= 1) return [...list]
    
    const newList = new Array(list.length)

    for(let i = 0; i < list.length; i++){
        newList[i] = list[i]
    }

    return newList
}

console.log(createAnotherArray([1, 2, 3, 4]))

// Aggregate & Comparative Thinking

// Compare two arrays — check if they are equal (same elements & order).

function isArraysEqual(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    if(list1.length !== list2.length) return false

    for(let i = 0; i < list1.length; i++){
        if(list1[i] !== list2[i]) return false
    }

    return true
}

// Compare two arrays — check if they contain the same elements (ignore order).

function isArrayElemetsEqual(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    if(list1.length !== list2.length) return false

    let freq = []

    for(let num of list1){
        freq[num] = (freq[num] || 0) + 1
    }

    for(let num of list2){
        if(!freq[num]) return false
        freq[num]--
    }

    return true
}

console.log(isArrayElemetsEqual([1,2,3], [3, 2, 1]))


function mergeTwoArrays(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    const newList = new Array(list1.length + list2.length)

    let index = 0

    for(let i = 0; i < list1.length; i++){
        newList[index++] = list1[i]
    }

    for(let i = 0; i < list2.length; i++){
        newList[index++] = list2[i]
    }

    return newList
}

console.log(mergeTwoArrays([1, 2], [3, 4]))

// Find the common elements between two arrays

function commonElementsInArray(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    let elements = []
    let freq = {}

    for(let num of list1){
        freq[num] = (freq[num] || 0) + 1
    }

    for(let num of list2){
        if(freq[num] > 0){
            elements.push(num)
            freq[num]--
        }
    }

    return elements
}

console.log(commonElementsInArray([1, 2, 1, 3, 4], [4, 1, 1, 3, 5, 6]))

// Find elements that are in one array but not in the other.

function differenceElementsInArrays(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    let elements = []
    let freq = {}

    for(let num of list2){
        freq[num] = true
    }

    for(let num of list1){
        if(freq[num] === undefined){
            elements.push(num)
        }
    }

    return elements
}

console.log(differenceElementsInArrays([1, 2, 3], [1, 2, 4, 5]))


// Count how many elements are common between two arrays

function countCommonElements(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    let count = 0
    let freq = {}

    for(let num of list1){
        freq[num] = (freq[num] || 0) + 1
    }

    for(let num of list2){
        if(freq[num] > 0){
            count++
            freq[num]--
        }
    }

    return count
}

console.log(countCommonElements([1,2,3,4], [4,5, 6, 3]))


// Find Element-wise sum of two arrays (A[i] + B[i])

function sumOfTwoArrays(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    if(list1.length !== list2.length){
        throw new Error("Array must be equal")
    }

    return list1.map((num, i) => num + list2[i])
}

console.log(sumOfTwoArrays([1, 2], [1, 2]))

// Find element-wise product of two arrays.

function productOfTwoArrays(list1, list2){
    if(!Array.isArray(list1) || !Array.isArray(list2)){
        throw new Error("Input must be an array")
    }

    if(list1.length !== list2.length){
        throw new Error("Arrays must have equal length")
    }

    return list1.map((num, i) => num * list2[i])
}

console.log(productOfTwoArrays([2,3], [2,3]))

// Create a frequency array of numbers

function countFrequencyOfNumbers(...numbers){

    let freq = {}
    
    for(let num of numbers){
        freq[num] = (freq[num] || 0) + 1
    }

    return [...numbers].map((num) => freq[num])

}

console.log(countFrequencyOfNumbers(1, 2, 1, 2, 1, 2))

// Print all elements that appear more than once

function repeatedElements(...numbers){
    let freq = {}
    
    for(let num of numbers){
        freq[num] = (freq[num] || 0) + 1
    }

    return Object.keys(freq).filter((key) => freq[key] > 1).map(Number)
}

console.log(repeatedElements(1,2, 3, 1, 3, 4,2))


// Logical & Applied Array Problems

// Check if the array is sorted in ascending order

function isArraySortedAscOrder(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be array")
    }

    for(let i = 1; i < list.length; i++){

        if(list[i] < list[i - 1]){
            return false
        }

    }

    return true
}

console.log(isArraySortedAscOrder([1, 2, 3, 4]))


// Check if the array is sorted in descending order.

function isArraySortedDecOrder(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be array")
    }

    for(let i = 0; i < list.length - 1; i++){
        if(list[i] < list[i + 1]) return false
    }

    return true
}

// Find the second largest element in an array.

function secondLargestElement(list){
     if(!Array.isArray(list)){
        throw new Error("Input must be array")
     }

     let largest = -Infinity
     let secLargest = -Infinity

     for(let num of list){
        if(num > largest){
            secLargest = largest
            largest = num
        }
        else if(num > secLargest && num !== largest){
            secLargest = num
        }
     }

     return  {largest, secLargest}

}

console.log(secondLargestElement([1, 2, 3, 4]))

// Find the second smallest element in an array.


function secondSmallestElement(list){
    if(!Array.isArray(list)){
        throw new Error("Input must be array")
    }

    let smallest = Infinity
    let secSmallest = Infinity

    for(let num of list){
        if(num < smallest){
            secSmallest = smallest
            smallest = num
        }
        else if(num < secSmallest && num !== smallest){
            secSmallest = num
        }
    }

    return {smallest, secSmallest}
}

console.log(secondSmallestElement([1, 2, 3, 4]))


// Find the difference between the largest and smallest element.

function differenceBtwLargestSmallest(list){
    if(!Array.isArray(list) || list.length === 0){
        throw new Error("Input must be array")
    }

    let largest = -Infinity
    let smallest = Infinity

    for(let num of list){
        if(num > largest){
            largest = num
        }
        if(num < smallest){
            smallest = num
        }
    }

    return largest - smallest
}

console.log(differenceBtwLargestSmallest([7, 4, 2, 9, 1]))

// Find the sum of all elements except the largest and smallest.

function sumOfElementsExceptLargestSmallest(list){
    if(!Array.isArray(list) || list.length < 3){
        throw new Error("Array must have at least 3 elements")
    }

    let smallest = Infinity
    let largest = -Infinity
    let sum = 0

    for(let num of list){
        if(num < smallest) smallest = num
        if(num > largest) largest = num
        sum += num
    }

    return sum - (smallest + largest)
}

console.log(sumOfElementsExceptLargestSmallest([2, 3, 4, 5, 2, 4, 5]))

// Count how many pairs of elements have a sum equal to a given number k.

function pairsOfElementsSumEqualsToK(list, k){
    if(!Array.isArray(list) || list.length < 2){
        throw new Error("Array must have at least 2 elements")
    }

    let count = 0
   
    for(let i = 0; i < list.length; i++){
        for(let j = i + 1; j < list.length; j++){
            if(list[i] + list[j] === k) count++
        }
    }

    return count
}

console.log(pairsOfElementsSumEqualsToK([1, 2, 3, 4], 6))

// Count how many elements are greater than the average of the array

function countElementsGreaterThanAverage(list){
    if(!Array.isArray(list) || list.length < 2){
        throw new Error("Array must have at least 2 elements")
    }
    
    const average = list.reduce((acc, num) => acc + num, 0)/ list.length;
    let count = 0

    for(let num of list){
        if(num > average) count++
    }

    return {average, count}

}

console.log(countElementsGreaterThanAverage([1, 2, 3, 4]))

// Print the frequency of each distinct element.

function elementFrequency(list){
    if(!Array.isArray(list) || list.length === 0){
        throw new Error("Input must be array")
    }

    const freq = {}

    for(let num of list){
        freq[num] = (freq[num] || 0) + 1
    }

    return freq
}

console.log(elementFrequency([1, 2, 3, 4, 1]))

// Print all unique elements (those that occur exactly once).

function printUniqueElements(list){
    if(!Array.isArray(list) || list.length === 0){
        throw new Error("Input must be a non-empty array")
    }

    const freq = {}

    for(let num of list){
        freq[num] = (freq[num] || 0) + 1
    }

    return Object.keys(freq).filter((key) => freq[key] === 1).map(Number)
}

console.log(printUniqueElements([1, 2, 3,1, 3, 3, 2, 5]))
