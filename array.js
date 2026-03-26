// 🔹 Test Data
const arr = [3, 7, 2, 9, 5, 7, 2];
const pairArray = [2, 3, 4, 5, 6, 7];
const target = 7;


// 1. Find pairs in an array that sum to target
function findPairs(array, target) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        for (let j = i + 1; j < array.length; j++) {
            if (array[i] + array[j] === target) {
                result.push([array[i], array[j]]);
            }
        }
    }

    return result;
}


// 2. Largest Number
function findLargest(arr) {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}


// 3. Second Largest Number
function secondLargest(arr) {
    let first = -Infinity;
    let second = -Infinity;

    for (let num of arr) {
        if (num > first) {
            second = first;
            first = num;
        } else if (num > second && num !== first) {
            second = num;
        }
    }
    return second;
}


// 4. Remove Duplicates
function removeDuplicates(arr) {
    let unique = [];
    for (let num of arr) {
        if (!unique.includes(num)) {
            unique.push(num);
        }
    }
    return unique;
}


// 5. Sort Array (Bubble Sort)
function sortArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}


// 6. Sum of All Elements
function sumArray(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}


// 🔹 Outputs
console.log("Pairs:", findPairs(pairArray, target));
console.log("Array:", arr);
console.log("Largest:", findLargest(arr));
console.log("Second Largest:", secondLargest(arr));
console.log("Remove Duplicates:", removeDuplicates(arr));
console.log("Sorted Array:", sortArray([...arr]));
console.log("Sum:", sumArray(arr));