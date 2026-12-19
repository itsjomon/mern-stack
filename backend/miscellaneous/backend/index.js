const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

app.get("/reg", (req, res) => {
    let { user, pass } = req.query;
    res.send(`Standard GET response. Welcome ${user}!`);
});

app.post("/reg", (req, res) => {
    // console.log(req.body);
    let { user, pass } = req.body;
    res.send(`Standard POST response. Welcome ${user}!`);
});

app.listen(port, () => {
    console.log("Hello world!");
});
