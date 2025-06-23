function lexical(){

    // console.log(' Out Username is :',userName);

    let userName = 'mahesh';

    function printMe(){
        console.log('Inner Username is: ',userName);
        let isloggedIn = true;
    }

    // console.log(isloggedIn);

    printMe();
}


lexical();
// console.log('Outer Username is: '+userName);
