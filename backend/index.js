const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const userRouter = require('./routes/user.router');
const postRouter = require('./routes/post.router');
const AuthCheck = require('./middleware/AuthCheck');
const categoryRouter = require('./routes/category.route');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.use("/web/category", categoryRouter);
app.use("/web/users", userRouter);
app.use("/web/posts", postRouter );

// Connect to MongoDB
mongoose.connect(process.env.DB_URL).then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT)
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});