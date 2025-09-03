let user = {
    name: 'John Watson',
    email: 'john@example.com', 
    phone: '+91 99999 11111',
    address: {
        adrsLine: '2144 Redwood Shores', 
        city: 'Bangalore', 
        pinCode: 520001
    },
    orders: [
        {
            oid: 101, 
            item: 'Shoe', 
            price: 3000,
            date: '20th June, 2021'
        },
        {
            oid: 201, 
            item: 'Bottle', 
            price: 400,
            date: '27th June, 2021'
        }
    ]
};

console.log("User Object is: ");
console.log (user);
console.log (typeof user);

console.log ("User Name is: "+user.name);
console.log("Order on "*user.orders[1].date+" has a price of "+user.orders[1].price);

let dish1 = {
    dishID: 1, 
    name: 'Burger', 
    price: 200, 
    category: 'Veg'
}

let dish2 = {
    dishID: 2, 
    name: 'Pizza', 
    price: 500, 
    category: 'Italian'
}

dish1.price = 250;
dish2.price = 410;

console.log ("Dish1 is: "+dish1); 
console.log(dish1);
console.log ("Dish2 is: "+dish2);
console.log(dish2);