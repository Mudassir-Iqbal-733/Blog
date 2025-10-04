
const Permission = require('../helpers/ACL');
const Post = require('../models/post.model');
const mongoose = require("mongoose")



const createPost = (req, res) => {
const { title, content, excerpt, category, readingTime } = req.body;
    const authorId = req.userId; // Assuming userId is set in the request by authentication middleware
     const image = req.file ? req.file.filename : null; 
    
    
    if (!title || !content) {
        return res.status(400).json({
            status : "Failed",
            message: 'Title and content are required' });
    }
    const newPost = new Post({
        title,
        image,
        content,
        authorId,
        excerpt,
        category
    });
    newPost.save().then(() => {
        res.status(201).json({ message: 'Post created successfully', post: newPost });
    }).catch((error) => {
        res.status(500).json({ message: 'Server error', error });
    });
};

const getAllPosts = async (req, res) => {
  try {
     const { category } = req.query;
    const query = {}
    if (category != undefined) {
      query.category = category
    }

  
    
    const posts = await Post.find(query).populate("authorId", "username image");

    res.status(200).json({
      status: "Ok",
      message: "Posts fetched successfully",
      posts,
    });
  } catch (error) {
    res.status(500).json({
      status: "Failed",
      message: "Server error",
      error,
    });
  }
};



const getSinglePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("authorId" , "username image")

    if (!post) {
      return res.status(404).json({ message: "Post not found" }); 
    }

    return res.status(200).json({post}); 
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const authorId = req.userId;
    const postId = req.params.id;
    const role = req.role;

    const authorObjectId = new mongoose.Types.ObjectId(authorId);
    const postObjectId = new mongoose.Types.ObjectId(postId);

    
    const post = await Post.findOne({ _id: postObjectId, authorId: authorObjectId });

    if (!post) {
      return res.status(403).json({
        status: "Failed",
        message: "Post not found or unauthorized to delete"
      });
    }

    if (!Permission(role, "delete")) {
      return res.status(403).json({
        status: "Fail",
        message: "Unauthorized to delete"
      });
    }

   
    await post.deleteOne();

    return res.status(200).json({
      status: "Ok",
      message: "Post successfully deleted"
    });

  } catch (error) {
    return res.status(500).json({
      status: "Failed",
      message: error.message
    });
  }
};

const getAllPostsByUser = async(req,res)=>{
    try {
        const authorObjectId = new mongoose.Types.ObjectId(req.userId);
        const posts = await Post.find({authorId : authorObjectId}).populate('authorId', 'username image')
        res.status(200).json({
            status : "Ok",
            message : "Posts fetched successfully",
             posts: posts
            
        });
    } catch (error) {
        res.status(500).json({
            status : "Failed",
            message : "Server error",
            error
        });
    }
}

module.exports = { createPost , getAllPosts ,getSinglePost , deletePost ,getAllPostsByUser };