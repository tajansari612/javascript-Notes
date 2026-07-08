/* 
    In JavaScript, hoisting is a behavior where variable and function declarations 
    are moved to the top of their containing scope (global or function) during 
    the compilation phase, before the code is actually executed.

    Essentially, JavaScript reads your code twice: first to find and set up all 
    the declarations (allocating memory), and second to actually execute the code line by line.

    Here is exactly how hoisting works for different types of declarations.

    1. Hoisting with var
    Variables declared with var are hoisted and initialized with a value of undefined.
    This means you can reference a var variable before it is declared in the code 
    without throwing an error, though it won't hold its actual assigned value yet.
*/
console.log(greeting); // Logs: undefined
var greeting = "Hello, world!";
console.log(greeting); // Logs: "Hello, world!"

// Behind the Scenes
// To the JavaScript engine, the code above effectively looks like this:
var greeting;          // Declaration is hoisted to the top and set to undefined
console.log(greeting); // Logs: undefined
greeting = "Hello!";   // Assignment happens where it originally was
console.log(greeting); // Logs: "Hello, world!"



/*
    2. Hoisting with let and const
    Variables declared with let and const are also hoisted, but they are not initialized. 
    Instead, they enter what is called the Temporal Dead Zone (TDZ).

    The TDZ is the period between the entering of the scope and the actual line 
    where the variable is declared. If you try to access a let or const variable in this zone, 
    JavaScript will crash and throw a ReferenceError.
*/
console.log(age); // ReferenceError: Cannot access 'age' before initialization
let age = 30;


/*
    3. Hoisting with Functions
    Function declarations are completely hoisted. This means both the function name 
    and its actual body (the code inside) are moved to the top. 
    Because of this, you can safely call a function before writing it.

*/
sayHi(); // Logs: "Hi there!"

function sayHi() {
  console.log("Hi there!");
}

// The Exception: Function Expressions
// If you assign a function to a variable (a function expression), 
// hoisting rules follow the variable's rules, not the function's.

sayHello(); // TypeError: sayHello is not a function
// (Because sayHello is hoisted as 'undefined', and you can't call undefined())

var sayHello = function() {
  console.log("Hello!");
};

// Note: If you used let or const for the function expression above, it would throw a ReferenceError instead.