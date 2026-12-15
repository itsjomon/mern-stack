// === Async func ===
// async keyword creates an async function

async function greet() {
    // throw "some random error";
    return "hello world!"; // return promise
}

greet()
    .then((result) =>{
        console.log("resolved")
        console.log(result)
    })
    .catch((err) => {
        console.log("rejected")
        console.log(err)
    })


let hello = async () => {
    return 5;
}; // returns a promise


// await keyword pauses the execution of its surrounding async func until the promise is settled ( resolved or rejected)

function getNum() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random() * 10) + 1;
            console.log(num);
            resolve();
        }, 1000)
    })
}

async function demo() {
    // await getNum();
    // await getNum();
    // getNum();

    try {
        await changeColor("red", 1000);
        await changeColor("green", 1000);
        await changeColor("blue", 1000);
    } catch (err) {
        console.log(err);
    }
    
    let a = 5;
    console.log(a);
    console.log("new num =", a + 3);
}

demo();

let h1 = document.querySelector("h1");

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        let num = Math.floor(Math.random() * 5) + 1;
        if (num > 2) {
            reject("rejected");
        }

        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed");
        }, delay);
    });
}
