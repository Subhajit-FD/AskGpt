const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName:{
        firstName:{
            type:String,
            require:true
        },
        lastName:{
            type:String,
            require:false
        },
    },
    email:{
        type:String,
        unique:true,
        required:true,
    },
    password: String,
},{timestamps:true});

module.exports = mongoose.model("user", userSchema);