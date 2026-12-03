// TODO: Create a multiline string using template literals
const firstName = "Akho";
const age = 20;
const course = "Web Development";
const school = "Life Choices";


const introduction = `
Hello, my name is ${firstName}.
I am ${age} years old.
I am studying ${course}.
My school is ${school}.
`;

console.log(introduction);

// TODO: Create a function that uses template literals for HTML generation

function generateHTML(name, age){

}
function generateHTML(name, age) {
    const html = `
        <div>
            <h1>Hello, ${name}!</h1>
            <p>You are ${age} years old.</p>
        </div>
    `;

}
function generateHTML(name, age) {
    const html = `
        <div>
            <h1>Hello, ${name}!</h1>
            <p>You are ${age} years old.</p>
        </div>
    `;

    return html;
}
const result = generateHTML("Akho", 20);

console.log(result);




// TODO: Convert regular functions to arrow functions

// 1. Greeting function
const greeting = (name) => {
    return "Hello " + name;
};

// 2. Addition function
const add = (a, b) => {
    return a + b;
};

// 3. Subtraction function
const subtract = (a, b) => {
    return a - b;
};

// 4. Multiplication function
const multiply = (a, b) => {
    return a * b;
};

// 5. Division function
const divide = (a, b) => {
    return a / b;
};

// 6. Square function
const square = (number) => {
    return number * number;
};

// 7. Check if number is even
const isEven = (number) => {
    return number % 2 === 0;
};

// 8. Check if number is positive
const isPositive = (number) => {
    return number > 0;
};

// 9. Convert minutes to seconds
const convertToSeconds = (minutes) => {
    return minutes * 60;
};

// 10. Calculate average
const average = (a, b, c) => {
    return (a + b + c) / 3;
};

// Display results
console.log(greeting("Akho"));
console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));
console.log(divide(10, 5));
console.log(square(4));
console.log(isEven(8));
console.log(isPositive(10));
console.log(convertToSeconds(5));
console.log(average(10, 20, 30));

// TODO: Use arrow functions with array methods

// Array of numbers
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 1. forEach() - Display each number
console.log("1. forEach Method:");

numbers.forEach((number) => {
    console.log(number);
});

// 2. map() - Multiply each number by 2
console.log("2. map Method:");

const doubled = numbers.map((number) => {
    return number * 2;
});

console.log(doubled);

// 3. filter() - Get even numbers
console.log("3. filter Method:");

const evenNumbers = numbers.filter((number) => {
    return number % 2 === 0;
});

console.log(evenNumbers);

// 4. reduce() - Calculate the total
console.log("4. reduce Method:");

const total = numbers.reduce((sum, number) => {
    return sum + number;
}, 0);

console.log(total);

// 5. find() - Find the first number greater than 5
console.log("5. find Method:");

const foundNumber = numbers.find((number) => {
    return number > 5;
});

console.log(foundNumber);

// 6. findIndex() - Find the position of number 7
console.log("6. findIndex Method:");

const position = numbers.findIndex((number) => {
    return number === 7;
});

console.log(position);

// 7. some() - Check if any number is greater than 9
console.log("7. some Method:");

const hasGreaterNumber = numbers.some((number) => {
    return number > 9;
});

console.log(hasGreaterNumber);

// 8. every() - Check if all numbers are positive
console.log("8. every Method:");

const allPositive = numbers.every((number) => {
    return number > 0;
});

console.log(allPositive);

// 9. sort() - Sort numbers in descending order
console.log("9. sort Method:");

const descending = [...numbers].sort((a, b) => b - a); 

console.log(descending);

// 10. includes() - Check if number 5 exists
console.log("10. includes Method:");

const exists = numbers.includes(5);

console.log(exists);

