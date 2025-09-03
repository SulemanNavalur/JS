//String - Word or Sentence
//Number - upto 64bit
//BigInt - Large number
//Boolean = true or false
//Object
//undefined
//Array


const name="Automation Testing"
const char='A'
let l=124424214214
let l1=BigInt("5325523532523523525523")
let b=true
let u
//Car is an Object
const Car={
model:"Thar",
Price:12345,
Brand: "Mahindra"
}
places = ["Bangalore", "Pune"]

//Array
const courses=["Java","JavaScript","HTML"]
console.log(name)
console.log(char)
console.log(l)
console.log(l1)
console.log(b)
console.log(u)
console.log(Car)
console.log(courses)

console.log(courses.concat(places))
courses.push("JMeter")//add new element
console.log(courses.concat(places))

courses.pop()//last element will be removed
console.log(courses)

let a1=null
console.log(typeof(b))