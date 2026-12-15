const express = require('express');
const app = express()
const port = 3000
const path = require('path');

app.use(express.static(path.join(__dirname, 'public/css')));
app.use(express.static(path.join(__dirname, 'public/js')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));


app.get('/', (req, res) => {
  res.render('home.ejs');
});

app.get('/hello', (req, res) => {
  res.send('hello');
});



app.get('/rolldice', (req, res) => { 
  let diceVal = Math.floor(Math.random() * 6) + 1; 
  res.render('rolldice.ejs', { diceVal }); 
});



app.get('/ig/:username', (req, res) => {
  const followers = ["abc", "pqn", "xyz"]
  let { username } = req.params;
  // console.log(username);
  res.render('insta.ejs', { username, followers });
});


app.get('/insta/:username', (req, res) => {
  let { username } = req.params;
  const instaData = require('./data.json');
  const data = instaData[username];
  if (data) {
    res.render('instagram.ejs', { data });
  } else {
    res.render('error.ejs');
  }
});



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
