const express = require('express');
const app = express()
const port = 3000

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

// app.use('/', (req, res) => {
//     // console.log(res);
//     console.log("req received");
//     // res.send("this is a basic response");

//     // res.send({
//     //     name: "Apple",
//     //     color: "Red",
//     // });

//     let code = "<h1>Fruits</h1> <ul><li>Apple</li><li>Orange</li><li>Mango</li></ul>";
//     res.send(code);
// });

app.get('/', (req, res) => {
    res.send('Hello World!');
});

// app.get('/apple', (req, res) => {
//     res.send('Hello Apple!');
// });

// app.get('/mango', (req, res) => {
//     res.send('Hello Mango!');
// });

// app.get('/*splat', (req, res) => {
//     res.send('404 Not Found');
// });


// app.post('/', (req, res) => {
//     res.send("You send a post req to root.");
// });



app.get('/:username/:id', (req, res) => {
    // console.log(req.params);
    // res.send('Hi there');

    // let { username, id } = req.params;
    // res.send(`Welcome @${username}. `);

    let { username, id } = req.params;
    let text = `<h1>Welcome @${username}.</h1>`;
    res.send(text);
});

app.get('/search', (req, res) => {
    // console.log(req.query);
    // res.send("no results");

    let { q } = req.query;
    // res.send(`Search results for the query: ${q}`);

    if(!q) {
        return res.send(`<h1>Nothing searched.</h1>`);
    }
    res.send(`<h1>Search results for the query: ${q}</h1>`);
})
