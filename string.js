let text = "Cypress" 
let l=text.length
console.log("Character at Index 3 "+text.charAt(3))
console.log("Length of text variable is "+l)
console.log("Character from index 1 to 3 is "+text.slice(1,3))
console.log(text.toUpperCase())
console.log(text.replace("Cypress", "Selenium"))
console.log(text.concat(" with JavaScript"))

let newstring = ''
for(let i = l; i >= 0; i--){
    newstring += text.charAt(i)
}
console.log(newstring)