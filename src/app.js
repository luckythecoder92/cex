const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/auth.routes.js');
dotenv.config();
connectDB();
app.use(express.json());
app.use('/api/users', userRoutes);
app.get('/', (req, res) => {
    res.send('Hello, World!');
});



module.exports = app;
