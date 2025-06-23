let nums = [100, 200, 300, 400, 500];

const myTotal = nums.reduce((acc, curr)=> acc + curr ,0);

// console.log(myTotal);


const shoppingCart = [
    {
        CourseName : "javascript",
        price : 2999
    },
    {
        CourseName : "ReactJs",
        price : 4999
    },
    {
        CourseName : "MongoDB",
        price : 1999
    },
]

const cartPrice = shoppingCart.reduce((acc, item)=> acc + item.price, 0);
console.log(cartPrice);