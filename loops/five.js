let coding = ['js', 'java', 'python', 'c++', 'c#', 'php', 'html', 'css', 'sql', 'swift'];

coding.forEach(printMe)

function printMe(item){
    // console.log(item);
}

coding.forEach((item, index, values)=>{
    // console.log(`Item is ${item} and index is ${index} and array is ${values}`);
})


const langs = [
    { 
        languageName: 'JavaScript',
        extension: 'js'
    },
    { 
        languageName: 'python',
        extension: 'py'
    },
    { 
        languageName: 'c++',
        extension: 'cpp'
    }
]

langs.forEach((item)=>{
    // console.log(item.extension);
})

const nums = [1,2,3,4,5,6,7,8,9,10];

let numbers = nums.filter((item)=> item%2!=0);

let numbers1 = nums.filter((item)=> {
    let result = item%2==0;
    return result;
})

// console.log(numbers1)



const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNums.filter( (num) => {
//     return num > 4
// } )

// const newNums = []

// myNums.forEach( (num) => {
//     if (num > 4) {
//         newNums.push(num)
//     }
// } )

// console.log(newNums);



const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];

let userBook = books.filter((item)=> (item.genre === 'History'));

// console.log(userBook);

userBook = books.filter((item)=> { return item.publish >= 2000 });

// console.log(userBook)

userBook = books.filter((item)=> {
    return item.publish >= 1998 && item.genre === 'Science'
})

// console.log(userBook);