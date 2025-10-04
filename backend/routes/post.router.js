const express = require('express');
const postRouter = require('express').Router();
const {createPost, getAllPosts, getSinglePost, deletePost, getAllPostsByUser} = require('../controllers/post.controller');
const AuthCheck = require('../middleware/AuthCheck');
const upload = require("../helpers/imageUpload")


postRouter.post("/create",[AuthCheck , upload.single("image")], createPost);

postRouter.get("/all",getAllPosts);
postRouter.get("/user/all",AuthCheck,getAllPostsByUser);


postRouter.get("/:id",getSinglePost);
postRouter.delete("/:id", AuthCheck ,deletePost);





module.exports = postRouter;
