// let jsonRes = '{"fact":"A group of cats is called a \u201cclowder.\u201d","length":38}';

// let validRes = JSON.parse(jsonRes);
// console.log(validRes);
// console.log(validRes.fact);


// let student = {
//     name: "Jomon",
//     mark: "87",
// };

// let stu = JSON.stringify(student);
// console.log(stu);



// === API Request ===
let url = "https://catfact.ninja/fact";

// fetch(url)
//     .then((res) => {
//         console.log(res);
//         // console.log(res.json());

//         // res.json().then((data)=> {
//         //     console.log(data);
//         // });
//         return res.json();
//     })
//     .then((data) => {
//         // console.log(data);
//         console.log(data.fact);
//     })
//     .catch((err) => {
//         console.log(err);
//     });


// fetch(url)
// .then((res) => {
//     return res.json();
// })
// .then((data) => {
//     console.log("data1 =", data.fact);
//     return fetch(url);
// })
// .then((res) => {
//     return res.json();
// })
// .then((data2) => {
//     console.log("data2 =", data2.fact);
// })
// .catch((err) => {
//     console.log(err);
// });


async function getFacts() {
    try {
        let res = await fetch(url);
        let data = await res.json();
        // console.log(res);
        console.log(data.fact);

        let res2 = await fetch(url);
        let data2 = await res2.json();
        console.log(data2.fact);
    } catch(e) {
        console.log(e);
    }
    
    console.log("bye");
}

getFacts();