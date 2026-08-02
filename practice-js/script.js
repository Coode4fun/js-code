"use strict"; // treat all JS code as newer version
// when in strict mode and undeclared variable cannot be used.

let name;
var email;
const accountID = 2;
const sum = accountID + 4;

/*
prefer not to use var
because of block scope and functional scope
*/

let accountCity = "patna";

name = 5;
email = 'c';
/*
accountID = 4; cannot be changed, rest all are mutable
accountCity = 4.34;
console.log(name);
console.log(email);
console.log(accountID);
console.log(accountCity);
*/
// insted of using so many console.log use console.table
console.table([accountID,accountCity,name,email,sum]);

// alert("Hello"); we are using node.js not browser

console.log(3+3); console.log(name) // bad practice
// focus on code redability

let value // variable is not assigned any value
console.log(value)
value = null // special value in JS which represent there is no value in the variable
// null is an assignment value
console.log(value)
console.log(typeof value)
console.log(typeof name)
console.log(typeof null)
console.log(typeof undefined)
