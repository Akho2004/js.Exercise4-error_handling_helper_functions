// TODO: Create a function that validates user input
function validateUserInput(input) {
  if (input === ""){ 
        return "Input is required.";
    }else {
        return "input is valid.";
    }
}

console.log(validateUserInput("akho"));
console.log(validateUserInput(""));

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrors(value) {
    try {
        if (value === "") {
            throw new Error("Input cannot be empty");
        }

        if (typeof value !== "number") {
            throw new TypeError("Input must be a number");
        }

        if (value < 0) {
            throw new RangeError("Number cannot be negative");
        }

        return "Input is valid";

    } catch (error) {
        return error.name + ": " + error.message;
    }
}


console.log(demonstrateErrors(""));
console.log(demonstrateErrors("Hello"));
console.log(demonstrateErrors(-5));
console.log(demonstrateErrors(10));


// TODO: Create a collection of helper functions for string manipulation
// 1. Convert a string to uppercase
function toUpperCase(str) {
    return str.toUpperCase();
}

// 2. Convert a string to lowercase
function toLowerCase(str) {
    return str.toLowerCase();
}

// 3. Reverse a string
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 4. Count the number of characters
function countCharacters(str) {
    return str.length;
}

// 5. Capitalize the first letter
function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// 6. Remove spaces from the beginning and end
function removeSpaces(str) {
    return str.trim();
}

// 7. Replace spaces with hyphens
function replaceSpaces(str) {
    return str.replaceAll(" ", "-");
}

console.log(toUpperCase("javascript"));
console.log(toLowerCase("HELLO WORLD"));
console.log(reverseString("coding"));
console.log(countCharacters("JavaScript"));
console.log(capitalizeFirstLetter("hello"));
console.log(removeSpaces(" Welcome "));
console.log(replaceSpaces("Hello World"));


// TODO: Create helper functions for array operations
// 1. Add an item to an array
function addItem(arr, item) {
    arr.push(item);
    return arr;
}

// 2. Remove the last item
function removeLastItem(arr) {
    arr.pop();
    return arr;
}

// 3. Find an item in an array
function findItem(arr, item) {
    return arr.includes(item);
}

// 4. Get the length of an array
function countItems(arr) {
    return arr.length;
}

// 5. Sort an array in ascending order
function sortArray(arr) {
    return [...arr].sort((a, b) => a - b);
}

// 6. Find the largest number
function findLargest(arr) {
    return Math.max(...arr);
}

// 7. Find the smallest number
function findSmallest(arr) {
    return Math.min(...arr);
}

// 8. Calculate the sum of an array
function sumArray(arr) {
    return arr.reduce((total, number) => total + number, 0);
}


let numbers = [10, 5, 20, 15];

console.log(addItem(numbers, 25));
console.log(removeLastItem(numbers));
console.log(findItem(numbers, 10));
console.log(countItems(numbers));
console.log(sortArray(numbers));
console.log(findLargest(numbers));
console.log(findSmallest(numbers));
console.log(sumArray(numbers));
        
