let express = require('express');
let bcrypt = require('bcrypt');
let mongoose = require('mongoose');
let bodyParser = require('body-parser');
let user = require('./model/user');
let app = express();
let path = require('path');


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: true }));


app.get('/register', (req, res) => {
    res.render('register');
});

mongoose.connect("mongodb://127.0.0.1:27017/3ab")
    .then(() => {
        console.log("Connected to MongoDB");
    })

    .catch((err) => {
        console.log(" connecting to MongoDB");
    });

app.post('/register', (req, res) => {
    let { Uname, Upass } = req.body;
    bcrypt.hash(Upass, 10, async (err, hash) => {
        let u = new user({ username: Uname, password: hash });
        await u.save();
        console.log("User registered successfully");

    });
    res.send("User registered successfully");


});



app.listen(3000, function () {
    console.log("Server is running on port 3000");
});