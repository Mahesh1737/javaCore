class user{
    constructor(username){
        this.username = username;
    }

    logIn(){
        console.log(`${this.username} is  logged in`);
    }

    role(){
        console.log(`Here, ${this.username} works as User`);
    }
}

class teacher extends user{
    constructor(username, password, email){
        super(username);
        this.password = password;
        this.email = email;
    } 
    
    addCourse(){
        console.log(`New course is added by ${this.username}`);
        super.role();
    }
    

}


const newTeacher = new teacher('Zoro', '123', 'mahesh@mahesh.com');
console.log(newTeacher.addCourse());
// console.log(newTeacher.role());


const newUser = new user('mahesh');
console.log(newUser.logIn());
console.log(newUser.role());

console.log(newTeacher instanceof teacher);