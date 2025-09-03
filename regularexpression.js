const prompt = require("prompt-sync")({sigint: true})

const num=/^[0-9]+$/;

function validate(input){
    if(num.test(input)){
        console. log("Input is a number "+input)
    }else{
        console. log("Input is not a number "+input)
    }
}
let input = prompt("Enter a Number: ")
validate(123);
validate("Testing")
validate(input)

console.log("********** Email format validation *************")
const emailFormat=/\S+@\S+\.\S+/;

function emailValidation(email){
    if(emailFormat.test(email)){
        console. log("Email is in valid format "+email)
    }else{
        console.log("Email is not in valid format "+email)
    }
}
let email=prompt ("Enter email id:")
emailValidation (email)