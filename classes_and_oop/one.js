const user = {
    userName : 'mahesh',
    loginCount : 12,
    isLoggedIn : true,
    usernameFunctioned : function(){
        console.log(this)
    }
};

console.log(user.userName);
console.log(user.usernameFunctioned());


//constructor in js
function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    return this
}

const userOne = new User('yash',12,false);
const usertwo = new User('shahu',90,true);
console.log(userOne);
// console.log(userOne);