let myObject = {
    name : 'mahesh',
    age : 22, 
    country : 'India',
    city : 'Nashik'
}

for (let i in myObject){
    // console.log(i+" = "+myObject[i]);
}


let arr = [1,2,3,4,5,6,7,8,9,10];

for (let [i] in arr){
    console.log(i);
}
