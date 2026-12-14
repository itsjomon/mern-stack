// === Call Stack ===
// The JavaScript call stack is a Last-In, First-Out (LIFO) data structure that the JavaScript engine uses to keep track of function execution. Because JavaScript is single-threaded, it has only one call stack and executes one function at a time.
function hello() {
    console.log("Inside hello function");
    console.log("Hello");
}

function demo() {
    console.log("Calling hello function");
    hello();
}

console.log("Calling demo function");
demo();


function one() {
    return 1;
}

function two() {
    return one() + one();
}

function three(){
    let ans = two() + one();
    console.log(ans);
}

three();



// === Breakpoint ====
// In JavaScript, a breakpoint is an intentional pause in your code's execution that allows you to inspect variable values, monitor the call stack, and step through logic line by line inside your browser's Inspect (Developer Tools) panel



// === JS is Single Threaded ===
// JavaScript runs one piece of code at a time on a single call stack, while the browser handles background tasks—like timers, network requests, and rendering—and uses the event loop to feed results back without freezing the page.

// Asynchronous nature
setTimeout(() => {
    console.log("Hello World!");
}, 2000);
setTimeout(() => {
    console.log("Hello Earth!");
}, 2000);

console.log("Hi there");



// === Callback Hell ===
let h1 = document.querySelector("h1");

// setTimeout(() => {
//     h1.style.color = "red";
// }, 1000);

// setTimeout(() => {
//     h1.style.color = "green";
// }, 2000);

// setTimeout(() => {
//     h1.style.color = "blue";
// }, 3000);


// function changeColor(color, delay, nextColor) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (nextColor) {
//             nextColor();
//         }
//     }, delay);
// }

// changeColor("red", 1000, () => {
//     changeColor("green", 1000, () => {
//         changeColor("blue", 1000);
//     });
// });

// callback nesting ->  callback hell

function changeColor(color, delay, nextColor) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed");
        }, delay);
    });
}

changeColor("red", 1000)
    .then(() => {
        return changeColor("green", 1000);
    })
    .then(() => {
        return changeColor("blue", 1000);
    })



// === Promises ===
// The Promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

// function savetoDB(data) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;

//     if (internetSpeed > 4) {
//         console.log("Data saved:", data)
//     } else {
//         console.log("Weak connection. Data not Saved.")
//     }
// }

// savetoDB("Hi, Hello");


// function savetoDB(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;

//     if (internetSpeed > 4) {
//         success();
//     } else {
//         failure();
//     }
// }

// savetoDB("Hi, Hello",
//     () => {
//         console.log("Data saved");
//         savetoDB("Hello, World!!!!!", 
//             () => {
//                 console.log("Data2 saved");
//             },
//             () => {
//                 console.log("Weak connection. Data2 not Saved.");
//             }

//         );
//     },
//     () => {
//         console.log("Weak connection. Data not Saved.");
//     }
// );

function savetoDB(data) {
    return new Promise((resolve, reject) => {
        let internetSpeed = Math.floor(Math.random() * 10) + 1;

        if (internetSpeed > 4) {
            resolve("Data saved");
        } else {
            reject("Weak connection. Data not Saved.");
        }
    })
}

savetoDB("Hi, Hello");


// === then() and catch() ===
// savetoDB("Hello, World1")
//     .then(() => {
//         console.log("resolved 1");
//         savetoDB("Hello, World2")
//             .then(() => {
//                 console.log("resolved 2");
//             })
//     })
//     .catch(() => {
//         console.log("rejected");
//     })

// savetoDB("Hello, World1")
//     .then(() => {
//         console.log("resolved 1");
//         return savetoDB("Hello, World2")
//     })
//     .then(() => {
//         console.log("resolved 2");
//         return savetoDB("Hello, World3")
//     })
//     .then(() => {
//         console.log("resolved 3");
//     })
//     .catch(() => {
//         console.log("rejected");
//     }) // promise chaining


// Promises are rejected and resolved with some data (valid results or errors)

savetoDB("Hello, World1")
    .then((result) => {
        console.log("resolved 1");
        console.log(result);
        return savetoDB("Hello, World2")
    })
    .then((result) => {
        console.log("resolved 2");
        console.log(result);
        return savetoDB("Hello, World3")
    })
    .then((result) => {
        console.log("resolved 3");
        console.log(result);
    })
    .catch((error) => {
        console.log("rejected");
        console.log(error);
    })
