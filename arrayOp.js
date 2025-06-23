const marvel_heroes = ["Thor", "Ironman", "Hulk", "Black Widow", "Captain America"];
const dc_heroes = ["superman", "batman", "wonderwoman", "greenlantern", "flash"];

// console.table(marvel_heroes);
// console.table(dc_heroes);

// // TO ADD ELEMENTS TO THE ARRAY
// marvel_heroes.push(dc_heroes);
// console.log(marvel_heroes);

// spread operator in js (...)

let all_real_heroes = [...marvel_heroes, ...dc_heroes];
console.log(all_real_heroes);

// const all_heroes = marvel_heroes.concat(dc_heroes);
// console.table(all_heroes);

// let numbers = [1,2,3,4,[5,6,7],[8,[9,10]]]; 
// console.log(numbers);

// console.log(numbers.flat(Infinity));

console.log(Array.isArray("Hitesh"))
console.log(Array.from("Hitesh"))
console.log(Array.from({ name: "hitesh" })) // interesting

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));