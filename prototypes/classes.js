class User{
    constructor(username){
        this.username = username;
    }

    //static --> method becomes inaccessible out of the class
    loggedIn(){
        console.log(`${this.username} is logged in!`);
    }
    
}

const newUser = new User('mahesh');
console.log(newUser.loggedIn());

//here how we can implement it without using the class

function User1(username){
    this.username = username;
}

User1.prototype.captalizeUsername = function (){
    console.log(`Hey, ${this.username.toUpperCase()} welcome back to world!`);
}

const newUser1 = new User1('mahesh');

newUser1.captalizeUsername();

//Another one.

class customer{
    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password;
    }

    encryptPassword(){
         return console.log(`password is encrypted to ---> ${this.password}abc`);
    }

    greetCustomer(){
        return console.log(`Dear ${this.username} welcome to the e-Store`);
    }
}

const newCustomer = new customer('mahesh', 'm@google.com', '2123');
// const just = customer.JSON(newCustomer);
console.log(newCustomer.encryptPassword());
console.log(newCustomer.greetCustomer());


//Another on without using the classes

function Customer(username, password, email){
    this.username = username;
    this.email = email;
    this.password = password;
}

Customer.prototype.encryptIt = function(){
    return console.log(`password is encrypted to ---> ${this.password}abc`);
}

Customer.prototype.greet = function(){
    return console.log(`Dear ${this.username} welcome to the e-Store`); 
}

const anotherCustomer = new Customer('saurabh',"098987", 's@meta.com');
console.log(anotherCustomer.encryptIt());
console.log(anotherCustomer.greet());


