const express = require('express');
const app = express()
require('dotenv').config()
const mongoose = require('mongoose');

const port = process.env.PORT
const URI = process.env.URI
const users = [];
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }))
app.use(express.json());


mongoose.connect(URI)
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.log('Error connecting to MongoDB:', err);
});

    app.get('/', (req, res) => {
        res.send('this is the home page hhh');
    })

    app.get('/home', (req, res) => {
        res.sendFile(__dirname + '\index.html');
    });

    app.get('/ejs', (req, res) => {
        let students = ['Oloye', 'Solomon', 'David', 'Deji']
        res.render('home', { name: "Fola", students })
    })

    app.get('/signup', (req, res) => {
        res.render('signup.ejs')
    })

    app.post('/login', (req, res) => {
        const user = req.body;
        users.push(user)
        console.log(users);
        res.send('Login Successful')

    })

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    })