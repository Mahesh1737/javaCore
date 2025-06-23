const promiseOne = new Promise((function (resolve, reject) {
    setTimeout(function () {
        console.log('async task is complete');
        resolve();
    }, 1000)
}));

promiseOne.then(function () {
    console.log('promise resolved');
})


new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log('async task 2 is complete');
        resolve();
    }, 1000)
}).then(function () {
    console.log('promise 2 is resolved');
})


const promiseTwo = new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve({
            username: 'mahesh', email: 'mahesh@mahesh.com'
        })
    }, 1000)
}).then(function (user) {
    console.log(user);
})



//use of the reject

const promiseThree = new Promise(function (resolve, reject) {
    let error = true;
    setTimeout(function () {
        if (!error) {
            resolve({
                username: 'mahesh', pass: '123'
            });
        }
        else {
           reject('Error: something went wrong');
        }

    }, 2000)
});

promiseThree.then(function (user) {
    // console.log(user.username);
    return user.username;
}).then(function (username) {
    console.log(username);
}).catch(function (error) {
    console.log(error);
}).finally(function () {
    console.log("This promise either execute resolve or reject it");
})




const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let err = true;
        if(!err){
            resolve({
                courseName : 'javascript',
                price : '4999'
            })
        }
        else{
            reject('Error: Promise is rejcted');
        }
    },3000);
});

async function consumePromiseFive(){
    try{
        const result = await promiseFive;
        console.log(result);
    }
    catch(error){
        console.log(error);
    }
}

consumePromiseFive();


async function consumePromise(){
    try{
        const response = await fetch("https://api.github.com/users/Mahesh1737");
        const result = await response.json();
        console.log(result);
    }
    catch(err){
        console.log("error: something went wrong in promiseFIve");
    }
}

// consumePromise();

fetch("https://api.github.com/users/Mahesh1737")
.then((response)=>{
    return response.json();
})
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(err)
})

