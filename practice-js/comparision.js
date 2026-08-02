// console.log(null > 0)
// console.log(null == 0)
// console.log(null >= 0)
// console.log("2a" == 2)
// console.log("2" === 2)
// for > and < null is converted to 0 and for null == 0 it compares to NaN

// equality check and <, > are different check in JS
// === strict check, checks both value and datatype

const myObj = {
    email : "ritwicksingh@gmail.com",
    name : "Ritwick singh"
}

const copyMyObj = myObj
console.log(copyMyObj.name)
copyMyObj.name = "Aayush"
console.log(myObj.name)
// non-primitive data types lies in heap memory so their reference is passed not the copy
  