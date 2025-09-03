//for loop

for(let a = 0; a < 5; a++)
{
    console.log("Value of is "+a)
}

console.log("******************")

const products = ["Laptop", "Mobiles", "Headphones", "Desktop", "Speakers", "Dress"]
for(let a = 0; a < products.length; a++)
{
        console.log(products[a])
}

console.log("******************")

const products1 = ["Laptop", "Mobiles", "Headphones", "Desktop", "Speakers", "Dress"]

for(let a = 0, l = products1.length, t = ""; a < l; a++)
{
    t += products1[a] + " ";
    console.log(t)
}    

console.log("********************************")
const products2=["Laptop","Mobiles","Headphones","Desktop"]
let a=0,
l=products2.length
t=""
for(;a<l;a++){//a=0,1,2,3,4,5
    t += products2[a]+" ";//t=t+products1[a]
    console.log(t)
}

console.log("********************************")
const list=["Laptop","Mobiles","Headphones","Item 4","Item 5"]
for(let item of list){
    console.log(item)
}

console.log("######### Nested For Loop #########")
for(let i=0;i<5;i++){//i=0,1,2,3,4
    console.log("Value of i is "+i)


    for(let j=0;j<5;j++){//j=0,1,2,3,4.....0,1,2,3,4...0,1,2,3,4.....0,1,2,3,4...0,1,2,3,4
        console.log("Value of j is "+j)
    }
}
