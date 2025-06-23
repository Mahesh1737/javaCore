
const mySymbol = Symbol("mykey");

let myUser = {
    name: "mahesh",
    age: 25,
    city: "pune",
    email: "mahesh@google.com",
    lastLoginDays: ["sunday", "monday", "tuesday"],
    isLoggedIn: false,
    [mySymbol]: "mykey"
}


// console.log(myUser["name"]);
// console.log(myUser.name);

// console.log(typeof mySymbol); // symbol


// Object.freeze(myUser);
// myUser.email = "mahesh@chatGpt.com";
// console.log(myUser);


myUser.greetings = function(){
    console.log("hello js user");
};

console.log(myUser);
console.log(myUser.greetings);
console.log(myUser.greetings());

myUser.greetings2 = () =>{
    console.log(`Hello js user ${myUser.name}`); //The referenceing the variable in the console is called interpolation
};

console.log(myUser);
console.log(myUser.greetings2);
console.log(myUser.greetings2());