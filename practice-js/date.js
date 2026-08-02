
let date = new Date()

// console.log(typeof date)  date is an object/instance of Date
// console.log(typeof Date)  it is the constructor function
// console.log(date)

// toString methods in date object
// console.log(date.toString())
// console.log(date.toDateString())
// console.log(date.toISOString())
// console.log(date.toJSON())
// console.log(date.toLocaleDateString())


// getter methods in date object
//console.table([date.getHours(),date.getMinutes(),date.getSeconds()])


let newDate = new Date("2023-4-4")
// console.log(newDate.getMonth() + 1)
// console.log(Date.now())
// console.log(Math.floor(Date.now()/1000))

console.log(newDate.toLocaleString())
newDate.toLocaleString('default',{
    weekday:"long"
})
console.log(newDate.toLocaleString())