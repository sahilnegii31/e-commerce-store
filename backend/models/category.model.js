const mongoose = require ('mongoose');

const categorySchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
    },
    slug : {
        type : String,
        required : true,
        lowercase : true,
        trim : true,
    },
    description : {
        type : String,
    },
    image : {
        type : String,
    },
    parentCategory : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'category',
        default : null, 
    },
    isActive : {
        type : Boolean,
        default : true,
        required : true,
    }

} , {timestamps : true});


module.exports = mongoose.model('category', categorySchema);