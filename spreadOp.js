let arr = ['ironman', 'captain america', 'thor', 'hulk'];

function adddHero(arr, hero) {
    return [...arr, hero];
}

const a= adddHero(arr, 'spiderman');

console.log(a); // ['ironman', 'captain america', 'thor', 'hulk', 'spiderman']