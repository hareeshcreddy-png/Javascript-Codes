//Declare variables
const name = "Hareesh Reddy";
let age = 32;
var city = "Bangalore";

// Output variables
console.log("Name: " + name);
console.log("Age: " + age);
console.log("City: " + city);

// Data types
let str = "Hello";      // string
let num = 10;           // number
let isTrue = true;      // boolean
let arr = [1, 2, 3];    // array
let obj = { name: "H" } // object

console.log(str);
console.log(num);
console.log(isTrue);
console.log(arr);
console.log(obj);

// Arithmetic operations
let a = 10, b = 5;

console.log(a + b); 
console.log(a - b); 
console.log(a * b); 
console.log(a / b); 

// Conditional statements
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Loops
for (let i = 0; i < 5; i++) {
    console.log(i);
}       

//while loop
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

// Functions
function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Hareesh"));  

//arrow function
const greetArrow = (name) => "Hello, " + name + "!";
console.log(greetArrow("Hareesh")); 

// Objects
const person = {
    name: "Hareesh",
    age: 32,
    city: "Bangalore"
};  
console.log(person.name);
console.log(person.age);
console.log(person.city);   

// Arrays
const numbers = [1, 2, 3, 4, 5];
console.log(numbers[0]); 
console.log(numbers.length);

// Classes
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }   
    greet() {
        return "Hello, my name is " + this.name + " and I am " + this.age + " years old.";
    }           
}
const person1 = new Person("Hareesh", 32);
console.log(person1.greet());          

// Promises
function fetchData() {
    return new Promise((resolve, reject) => {       
        setTimeout(() => {
            const data = { name: "Hareesh", age: 32 };
            resolve(data);
        }, 2000);
    });
}
fetchData().then(data => {
    console.log(data);
}).catch(error => {
    console.error(error);
}); 

// Async/Await
async function getData() {
    try {   
        const data = await fetchData();
        console.log(data);
    }
    catch (error) {
        console.error(error);
    }

    // Example of using async/await with a simple delay function
    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }   

    async function delayedMessage() {
        await delay(1000);
        console.log("This message is delayed by 1 second.");
    }   
    delayedMessage();
}           
getData();

// Error handling
try {
    let result = 10 / 0;        
    if (!isFinite(result)) {
        throw new Error("Division by zero is not allowed.");
    }
    console.log(result);
}   
catch (error) {
    console.error("Error: " + error.message);
}       

// Template literals
const greeting = `Hello, my name is ${name} and I am ${age} years old.`;
console.log(greeting);

// Destructuring
const { name: personName, age: personAge } = person;
console.log(personName);

// Spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArr = [...arr1, ...arr2];
console.log(combinedArr);

// Rest parameters
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4)); // Output: 10

// Default parameters
function greetWithDefault(name = "Guest") {
    return `Hello, ${name}!`;
}   

// Example usage
console.log(greetWithDefault());    
console.log(greetWithDefault("Hareesh"));

// Arrow functions and 'this' context
const person2 = {   
    name: "Hareesh",    
    greet: function() {
        console.log(`Hello, my name is ${this.name}.`);
    }   
};
person2.greet(); // Output: Hello, my name is Hareesh.              
const person3 = {
    name: "Hareesh",
    greet: () => {  
        console.log(`Hello, my name is ${this.name}.`);
    }
};
person3.greet(); // Output: Hello, my name is undefined.            
