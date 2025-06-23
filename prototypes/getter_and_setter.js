class bankAccount{
    constructor(username, initialBalance){
        this.username = username;
        this.initialBalance = initialBalance;
    }
    
    get balance(){
        return `Dear, ${this.username} Your bank balance: ${this.initialBalance}`;
    }

    set balance(amount){
        if(amount<=0){
            console.log('amount should be positive');
        }
        else{
            this.initialBalance += amount;
            console.log(`Dear, ${this.username} your ${amount} is deposited, your Initial balance: ${this.initialBalance}`);
        }
    }

}

const newUser = new bankAccount('mahesh', 1000);
const newUser1 = new bankAccount('Yassh', 2000);
console.log(newUser.balance);
console.log(newUser1.balance);

newUser.balance = 500;
newUser1.balance = 15000;

// console.log(newUser.balance);