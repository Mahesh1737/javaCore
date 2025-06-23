
//Lets build the table for 1 to 10 numbers using for loop

for (let i=1; i<=10;i++){
    // console.log(`${i}th table`);
    for(let j=1;j<=10;j++){
        // console.log(i*j);
    }
}


let marvel_heroes = ['Iron', 'Thor', 'Hulk', 'Black Widow', 'Captain America'];

let n = marvel_heroes.length;
// console.log(n);
for (let i=0;i<n;i=i+1){
    // console.table(marvel_heroes[i]);
}



//break statement in for loops
for (let i=1;i<=10;i++){
    if(i==5){
        // console.log(`5 detected`);
        break;
    }
    // console.log(i);
}

//continue statement in for loops
for (let i=1;i<=10;i++){
    if(i==5){
        console.log(`5 detected`);
        continue;
    }
    console.log(i);
}