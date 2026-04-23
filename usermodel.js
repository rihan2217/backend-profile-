const mongoose = require('mongoose');

const conn = mongoose.connect('mongodb://127.0.0.1:27017/formuser');

if(conn)console.log("coonection build");

const UserSchema = mongoose.Schema({
    "username":String,
    "email":String,
    "image":String,
})

module.exports = (mongoose.model("user",UserSchema));