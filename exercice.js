// String Manipulation Functions

// Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}


// Count Characters
function countCharacters(str) {
    return str.length;
}


// Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}



// Array Functions

// Find Maximum
function findMaximum(arr) {
    return Math.max(...arr);
}


// Find Minimum
function findMinimum(arr) {
    return Math.min(...arr);
}


// Sum of Array
function sumArray(arr) {
    let sum = 0;

    for (let num of arr) {
        sum += num;
    }

    return sum;
}


// Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}



// Mathematical Functions

// Factorial
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}


// Prime Number Check
function isPrime(n) {

    if (n <= 1) {
        return false;
    }

    for (let i = 2; i < n; i++) {

        if (n % i === 0) {
            return false;
        }
    }

    return true;
}


// Fibonacci Sequence
function fibonacci(n) {

    let sequence = [0, 1];

    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence.slice(0, n);
}



// Test Examples

console.log(reverseString("hello"));
// olleh

console.log(countCharacters("JavaScript"));
// 10

console.log(capitalizeWords("javascript is easy"));
// Javascript Is Easy

console.log(findMaximum([3, 7, 2, 9]));
// 9

console.log(findMinimum([3, 7, 2, 9]));
// 2

console.log(sumArray([1, 2, 3, 4]));
// 10

console.log(filterArray([1, 2, 3, 4], x => x > 2));
// [3,4]

console.log(factorial(5));
// 120

console.log(isPrime(11));
// true

console.log(fibonacci(10));
// [0,1,1,2,3,5,8,13,21,34]