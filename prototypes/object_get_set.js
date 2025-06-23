const newUser = {
    username: 'mahesh',
    _password: 'abc',

    get password(){
        return this._password.toUpperCase();
    },

    set password(value){
        this._password = value;
    }
}

console.log(newUser.password);
