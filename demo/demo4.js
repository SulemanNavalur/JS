let prompt = require('prompt-sync')();

let menu = {
    burger: 100,
    fries: 50,
    pizza: 300,
    cola: 80,
    noodles: 220
}

let cart = [];
console.log("Cart is: "+cart+" Items: "+cart. length);

while(true){
    let dishName = prompt("Enter Dish to Add to Cart: ")

    if(dishName == "quit"){
        break;
    }

    let dish = {
        name: dishName, 
        price: menu[dishName]
    }

    cart.push(dish);
}

console.log("Final Cart is: "+cart);
console.log(cart);
console.log("Total Items in cart: "+cart.length);

console.log("Dishes in Cart: ");
let totalAmount = 0;
for(let dish of cart){
    console.log(dish); 
    totalAmount += dish.price;
}

console.log("Total Amount of Cart: "+totalAmount);