const accountId = 1433;  //As accountId is constant it can't be changed

//accountId = 123;  //not allowed

let accountEmail = "taj@gmail.com";
var accountPassword = "12345";
accountCity = "dholakpur";
let accountState;

/*
    Prefer not to use var because of issue in block scope and functional scope
*/
console.log(accountId,accountEmail,accountPassword,accountCity,accountState);  //Print values with single space gap
console.table([accountId,accountEmail,accountPassword,accountCity,accountState]); //Print values in tabular form

/*   Let vs Var
In JavaScript, var and let are both used to declare variables, 
but they behave very differently under the hood. 
let is the modern standard, while var is the legacy way of doing things.

The 3 Main Differences:

    1. Scope (Where the variable lives)
    var is function-scoped: If you declare a var inside a function, 
    it’s available anywhere in that function. 
    If declared outside, it becomes global. 
    It completely ignores block statements like if loops or for loops.

    let is block-scoped: A block is anything inside curly braces {}. 
    If you declare a let variable inside an if statement or a loop, 
    it only exists inside those braces.

    
    2. Hoisting (When the variable is created)
    Both var and let are hoisted (moved to the top of their scope before code runs), 
    but they are initialized differently.

    var is initialized with undefined: You can technically access a var before its actual 
    line of code without crashing your program.

    let is not initialized: It goes into a Temporal Dead Zone (TDZ). 
    If you try to use it before its declaration line, your code will throw an error.
    Example:
    console.log(x); // Logs: undefined
    var x = 5;

    console.log(y); // ReferenceError: Cannot access 'y' before initialization
    let y = 10;


    3. Redeclaration
    var allows it: You can accidentally redeclare the same variable name multiple times 
    in the same scope, and JavaScript won't blink an eye. This often leads to bugs.

    let forbids it: If you try to redeclare a let variable in the same scope, 
    JavaScript will throw a syntax error.

    Example:
    var user = "Alice";
    var user = "Bob"; // Totally fine with var

    let age = 25;
    let age = 30; // SyntaxError: Identifier 'age' has already been declared
*/