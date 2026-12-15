let url = "https://catfact.ninja/fact";

let btn1 = document.querySelector("#btn1");

btn1.addEventListener("click", async () => {
    let fact = await getFact();
    console.log(fact);

    let p = document.querySelector("#catFact");
    p.innerText = fact;
});

async function getFact() {
    try {
        let res = await axios.get(url);
        // console.log(res);
        return res.data.fact;
    } catch (e) {
        console.log(e);
        return "No fact found"
    }
}

// getFact();



// =====



let url2 = "https://dog.ceo/api/breeds/image/random";

let btn2 = document.querySelector("#btn2");

btn2.addEventListener("click", async () => {
    let link = await getImg();
    console.log(link);

    let img = document.querySelector("#dogImg");
    img.setAttribute("src", link)
});

async function getImg() {
    try {
        let res = await axios.get(url2);
        // console.log(res);
        return res.data.message;
    } catch(e) {
        console.log(e);
        return "No image found"
    }
}

// getImg();



// =====



// Sending headers with API req
const url3 = "https://icanhazdadjoke.com/";

async function getJoke() {
    try {
        const config = { headers: { Accept: "application/json"} };
        let res = await axios.get(url3, config);
        // console.log(res);
        console.log(res.data);
    } catch(e) {
        console.log(e);
        return "No joke found"
    }
}

getJoke();



// =====



let url4 = "http://universities.hipolabs.com/search?name=";

let btn3 = document.querySelector("#btn3");

btn3.addEventListener("click", async () => {
    let country = document.querySelector("input").value;
    console.log(country);

    let clgArr = await getClg(country);
    show(clgArr);
});

function show(clgArr) {
    let list = document.querySelector("#list");
    list.innerText = "";

    for (let clg of clgArr) {
        console.log(clg.name);

        let li = document.createElement("li");
        li.innerText = clg.name;
        list.appendChild(li);
    }
}

// let country = "india";

async function getClg(country) {
    try {
        let res = await axios.get(url4 + country);
        // console.log(res);
        // console.log(res.data);
        return res.data;
    } catch(e) {
        console.log(e);
        return [];
    }
}

// getClg();
