const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true,
    },
    price : {
        type : Number,
        required : true,
    },
    images : {
        type : [String],
        required : true,
    },
    category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'category',
        required : true,
    },
    stock : {
        type : Number,
        required : true,
    },
    brand : {
        type : String,
    },
    isActive : {
        type : Boolean,
        default : true
    }
} , { timestams : true });

module.exports = mongoose.model('product' , productSchema);