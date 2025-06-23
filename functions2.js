function calculateCartPrice(...num1){
    return num1;
}

console.log(calculateCartPrice(200,100,500,500));

let myArray = [200, 400, 100, 600];

function returnArrayValues(AnyValues){
    return AnyValues[2];
}

console.log(returnArrayValues(myArray));

const users = {
    name: "mahesh",
    age: 25,
    city: "pune",
}

function Greetings(AnyObject){
    console.log(`hello ${AnyObject.name}, your age is ${AnyObject.age} and you are from ${AnyObject.city}`)
}

console.log(Greetings(users));