// let n = 5;

// for (let i = 1; i <= n; i++) {
//     console.log("hello, world!", i)
// }

// console.log("bye");


console.log(process.argv);

let args = process.argv;

for (let i = 2; i < args.length; i++) {
    console.log("hi to", args[i]);
} // Run: node script.js name1 name2 -> process.argv captures all passed values (index 2+), printing "hi to <name>" for every name you enter.



// const someValue = require("./math")
// console.log(someValue);


// const math = require("./math");
// console.log(math);

// console.log(math.sum(2, 4));
// console.log(math.g);



// const info = require("./fruits");
// console.log(info);
// console.log(info[0]);
// console.log(info[0].name);



import {sum, g} from "./math.js";
console.log(sum(4, 2));



import { generate, count } from "random-words";
console.log(generate());
