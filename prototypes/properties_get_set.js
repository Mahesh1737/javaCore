function User(username, email, password){
    this._username = username;
    this._email = email;
    this._password = password;

    Object.defineProperty(this, 'password', {
        get:function(){
            console.log('In the getter method');
            return `hey ${this._username} your password is ${this._password.toUpperCase()}`;
        },
        set:function(value){
            this._password = value;
            console.log('In the setter method');
        }
    })

}

const newUser = new User('Nami', 'nami@strawhat.com', 'burglar');
console.log(newUser.password);
newUser.password = 'catburglar';
console.log(newUser.password);