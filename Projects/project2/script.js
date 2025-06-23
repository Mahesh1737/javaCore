const form = document.querySelector('form');

form.addEventListener('submit', function(e){
    e.preventDefault();
    // console.log(e);

    const height = (document.querySelector('#height').value);
    console.log(height); 
    const weight = document.querySelector('#weight').value;
    const result = document.querySelector('#result');

    console.log(`${height}, ${weight}`);

    if(weight<0 || weight==='' || isNaN(weight)){
        result.style.color = 'red';
        result.innerHTML = `Please enter the valid Weight ${weight}`;
    }
    else if(height<0 || height==='' || isNaN(height)){
        result.style.color = 'red';
        result.innerHTML = `Please enter the valid Height ${height}`;
    }
    else{
        const bmi = Number((weight/((height*height)/(100*100))).toFixed(2));
        // const bmi = (weight/((height*height)/1000)).toFixed(2);
        console.log(typeof bmi);
        console.log(bmi);
        if(bmi<18.60){
            result.style.color = 'green';
            result.innerHTML = `Your Under weight : ${bmi}`;
        }
        else if(bmi>=18.60 && bmi<=24.90){
            result.style.color = 'green';
            result.innerHTML = `Your Normal ${bmi}`;

        }
        else if(bmi>24.90){
            result.style.color = 'green';
            result.innerHTML = `Your Overweight ${bmi}`;
        }
    }
})