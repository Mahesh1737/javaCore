let myNums = [1,2,3,4,5,6,7,8,9,10]
console.log(myNums);

// let newNums = myNums.map((item)=> item = item + 10);

// let newNums = myNums.map((item)=> item*10).map((item)=> item+1);

let newNums = myNums.map((item)=> item*10).map((item)=> item+1).filter((item)=> item % 2 !== 0);

console.log(newNums);