const productModel = require('../models/product.model');

const createProduct = async (req , res) => {
    const {name , images , price , stock , category , description , brand } = req.body;

    const product = new productModel({
        name : name,
        images : images,
        price : price,
        description : description,
        brand : brand,
        category : category,
        stock : stock
    })

    await product.save();

    return res.status(201).json({
        message : "Product Listed Successfully"
    })
};

const updateProduct = async (req , res) => {
    const product = await productModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true , runValidators : true, }
    )
    if(!product){
        return res.status(404).json({
            message : "No Product Found"
        })
    }
    return res.status(200).json({
        message : "Product Updated Successfully",
        product : product
    })
};

const deleteProduct = async ( req , res) => {
    const id = req.params.id;
    if(!id) {
        return res.status(401).json({
            message : "No id found"
        })
    }
    const product = await productModel.findByIdAndDelete(id);

    if(!product){
        return res.status(404).json({
            message : "Product Not Found "
        })
    }
    res.status(200).json({
        message : "Product deleted successfully",
        product : product 
    })
};

const getAllProducts = async (req , res) => {
    const products = await productModel.find({});

    res.status(200).json({
        message : "All product fetched ",
        products : products
    })
};

const getProduct = async (req , res) => {
    const product = await productModel.findById(
        req.params.id
    );
    if(!product) {
         return res.status(400).json({
            message : "Product Not Found!!"
         })
    }
    res.status(200).json({
        message : "Product fetched",
        product : product
    })
};

module.exports = {
    createProduct,
    updateProduct,
    getAllProducts,
    getProduct,
    deleteProduct,
}