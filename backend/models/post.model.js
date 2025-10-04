const mongoose = require('mongoose');
require('dotenv').config();
const path = require('path');

const postSchema = new mongoose.Schema({
    authorId : { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
     title: { type: String, required: true },
    content: { type: String, required: true },
    excerpt : {
    type : String,
    required : true
},
    image : 
    {type : String,
     required : true,
     default : "avatar.png",
    get: (val) => {
    if (!val) return val;
    return `${process.env.SERVER_URL}/uploads/${val}`;
  }
},
 readingTime: {
        type: Number,
        require: true,
        min: [5, "Minimum reading time is 5 mints"],
        max: [25, "Maximum reading time is 25 minutes"],
        default: 5
    },
   
    category :{
        type : String,
        required : true,
        default : "Uncategorized",
    }

}, { timestamps: true , toJSON : { getters : true}, toObject : { getters : true} });

module.exports = mongoose.model('Post', postSchema);

