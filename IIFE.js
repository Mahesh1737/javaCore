//IMMEDIATELY INVOKED FUCTION EXPRESSION (IIFE)
// This is a design pattern that allows you to execute a function immediately after defining it.

(function chai(){
    console.log("Database connected");
})();

((username)=>{
    console.log(`hey, ${username} database connected successfully`);
    console.log("this is the second IIFE function");
})("Yass");