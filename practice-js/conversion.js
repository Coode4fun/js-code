let name = "ritwick"
let value = null
console.log(typeof name)

console.log(typeof value)

value = Number(value)
name = Number(name)
console.log(typeof Number(name))
console.log(typeof Number(value))
console.log(value)
console.log(name)

let isLoggedIn = "dfsgd"
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)
console.log(typeof booleanIsLoggedIn)

let someNumber = false
let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof stringNumber)


/* 
number conversion
"4" => 4
"4abc" => NaN(not a number) type is number
true => 1, false => 0
null => 0
*/


/*
boolean conversion
"4", "abc" => true
-4,4,23 => true
0 => false
"" => false
*/

/*
String conversion
45 => "45"...
true => "true"....
*/


// console.log("1" + 2 +2)
// console.log(1+1+"2")
// console.log(true)

value = 12
console.log(++value)
console.log(value)
console.log(value++)
console.log(value)