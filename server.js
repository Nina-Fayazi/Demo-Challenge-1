const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const articleRoutes = require('./routes/articleRoutes');

dotenv.config();
const app = express();


connectDB();


app.set('view engine', 'ejs');


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.use('/', articleRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));