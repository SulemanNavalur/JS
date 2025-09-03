//functions without parameter 
function print(){
    console.log("Functions without Parameter")
}
print()

//function without parameters 
function add(){
    let a=10;
    let b=20;
    let c=a+b;
    console.log(c)
}
add()
add()

//function with parameter
function add(a1,b1){
    let c1=a1+b1;
    console.log(c1)
}
add(12,23)
add(1234,2345)
function add1(a,b,c){
    let d=a+b+c;
    console.log(d)
}

add1(45,56,112)

function sum(a,b){
    console.log("Sum is "+(a+b))
}
sum(1,2)

//functions with return type

function test(a, b){
    let c=a+b 
    return c;
}
test(10, 20)
let i=test(11,22)
console.log("Value of i is "+i)
