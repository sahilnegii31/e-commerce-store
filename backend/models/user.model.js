const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
        minlength : 8,
    },
    addresses : {
        type :String , 
        required : true,
    },
    avatar : {
        type : String,

    },
    isVerified : {
        type : Boolean,
        required : true,
    },

    isActive : {
        type : Boolean,
        required : true,
    },

    role : {
        type : String,
        required : true,
    },
    phone : {
        type : String,
        required : true,
    }

} , {timestamps : true});

module.exports = mongoose.model('user' , userSchema);