const mongoose = required('mongoose');

const orderSchema = new mongoose.Schema({
    name : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'user',
    },
    items : {
        type : []
    }



},{timestamps : true});

module.exports = mongoose.model('order' , orderSchema);