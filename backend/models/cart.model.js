const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'user',
        required : true,
        unique : true,
    },

    items: [
        {
            product : {
                type : mongoose.Schema.Types.ObjectId,
                ref : 'product' ,
            },
            quantity : {
                type : Number,
                default : 1,
                min : 1,
                required : true,
            }
        }
    ]
} , {timestamps : true});


module.exports = mongoose.model('cart' , cartSchema);