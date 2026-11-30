const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello, DevOps! My first project is running.');
});

app.listen(3000, () => {
    console.log('Application running on port 3000');
});