let arr = [1,2,3,4,5,6,7,8,9,10];

for (element of arr){
    // console.log(element);
}

const greetings = "Congratulations! on doing nothing!";

for (let greet of greetings){
    // console.log(`\t${greet}`);
}

//nullish values in javascript
let num = 12 ?? null;
// console.log(num);


let map = new Map();

map.set('IN', 'India');
map.set('US', 'United states');
map.set('RS', 'Russia'); 
map.set('JP', 'Japan'); 
map.set('JP', 'Japan'); 

console.log(map.get('IN'));


for (let [key,value] of map){
    // console.log(key+":- "+value);
}


let myObject = {
    name : 'mahesh',
    age : 22, 
    country : 'India',
    city : 'Nashik'
}
console.log(myObject);

for (let [i, j] of myObject){
    console.log(`${i} This is the key and ${j} is the value`);
}


