const express = require('express');
const app = express();
const port = 5000;
const customers = [
    { id: 1, name: 'John Doe', age: 30, gender: 'male' },
    { id: 2, name: 'Jane Smith', age: 25, gender: 'female' },
    { id: 3, name: 'Bob Johnson', age: 40, gender: 'male' },
    { id: 4, name: 'Elisa James', age: 34, gender: 'female' },
    { id: 5, name: 'Elon Musk', age: 10, gender: 'male' },
    { id: 6, name: 'Phil Jones', age: 20, gender: 'male' },
]

app.get('/customers', (req, res) => {
    res.send(customers)
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})