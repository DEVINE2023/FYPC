const express = require('express');
const connectDB = require('./db.js');

const app = express();

connectDB();

app.listen(4000, () => {
    console.log("App is running on port 4000");
});
