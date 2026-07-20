
// String Manipulation Functions

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}


// 2. Count Characters
function countCharacters(str) {
    return str.length;
}


// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}



// Array Functions


// 4. Find Maximum
function findMaximum(arr) {
    return Math.max(...arr);
}


// 5. Find Minimum
function findMinimum(arr) {
    return Math.min(...arr);
}


// 6. Sum of Array
function sumArray(arr) {
    let sum = 0;

    for (let num of arr) {
        sum += num;
    }

    return sum;
}


// 7. Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}



// Mathematical Functions


// 8. Factorial
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}


// 9. Prime Number Check
function isPrime(number) {

    if (number <= 1) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}


// 10. Fibonacci Sequence
function fibonacci(terms) {

    let sequence = [0, 1];

    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence.slice(0, terms);
}