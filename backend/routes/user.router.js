const express = require('express');
const userRouter = express.Router();
const { Signup, login } = require('../controllers/user.controller');
const upload = require("../helpers/imageUpload")


// Create a new user
userRouter.post("/signup", upload.single("image"),Signup);
userRouter.post("/login",login);


module.exports = userRouter;






