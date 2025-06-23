const boxes = document.querySelectorAll('.container');

// console.log(boxes);

boxes.forEach(function (e) {
    // console.log(e);
    console.log(e.id);
    let colorId = e.id;
    e.addEventListener('click', (box) => {
        colorId = colorId;
        console.log(colorId);
        // console.log(eId);
        switch (colorId) {
            case 'grey':
                document.body.style.backgroundColor = 'grey';
            break;
            
            case 'blue':
                document.body.style.backgroundColor = 'blue';
            break;
            case 'red':
                document.body.style.backgroundColor = 'red';
            break;
            case 'green':
                document.body.style.backgroundColor = 'green';
            break;
        }
    });
})
