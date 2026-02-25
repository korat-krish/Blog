const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title :{
        type:String,
        required:true
    },
    image :{
        type:String,
        required:true
    },
    content :{
        type:String,
        required:true   
    },
    category :{
        type:String,
        required:true
    },
    author : {
        type:String,
        requiured:true
    }
})
const blogmodel = mongoose.model('Blog',blogSchema);
module.exports = blogmodel;