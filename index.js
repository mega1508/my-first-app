const _ = require('lodash');
const add = require('./calci');

let sum= add.addition(8,6);
console.log(`value of sum:${sum}`);

const arr=[1,5,false,87,undefined];

let out= _.compact(arr);

console.log(out);



