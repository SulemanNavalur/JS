let dishes = [
    {
        name: 'Burger', 
        price: 100
    },
    {
        name: 'Pizza',
        price: 500
    },
    {
        name: "Waffles",
        price: 300
    },
    {
        name: 'Pasta',
        price: 250
    },
    {
        name: 'Pancakes', 
        price: 150
    }
]

function printArray(array){
    for(let item of array){
        console.log (item);
    }
}

function sortonPrices(dish1, dish2){
    //return dish1.price - dish2.price;
    return dish2.price - dish1.price;
}

dishes.sort(sortonPrices);

printArray(dishes);