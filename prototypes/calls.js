function setUsername(username){
    this.username = username;
    console.log('called');
}

function createUser(username, email, password){
    setUsername.call(this,username)
    this.email = email
    this.password = password
}

const userOne = new createUser('mahesh', 'mahesh@fb.com', '2123');
const userTwo = new createUser('Yash', 'Yash@fb.com', '1234');

console.log(userOne);
console.log(userTwo);



//another example

function greet(username, age, role){
    console.log(`hey, ${username} you turned ${age} and now you have selected for the ${role}`);
}

function User(username, age, role){
    this.age = age;
    this.username = username;
    this.role = role;
}

const newUser = new User('mahesh', 22, 'web developer');
console.log(newUser.call());/