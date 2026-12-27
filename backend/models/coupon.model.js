const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    code : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        uppercase : true,
    },
    discountType : {
        type : String,
        required : true,
        Enum : ['percentage' , 'fixed'],
    },
    discountValue : {
        type : Number,
        required : true,
        min : 0.01,
    },
    expiryDate : {
        type : Date,
        required : true,
    },
    usageLimit : {
        type : Number,
        min : 1,
    },
    usedCount : {
        type : Number,
        default : 0,
    },
    minimumOrderAmount : {
        type : Number,
        min : 0,
    },
    isActive : {
        type : Boolean,
        default : true,
    }   
} , {timestamps : true});

module.exports = mongoose.model('coupon' , couponSchema);