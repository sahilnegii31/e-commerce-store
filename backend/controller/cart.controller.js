const cartModel = require("../models/cart.model");
const productModel = require("../models/product.model");

const addToCart = (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({
      message: "No Product Found",
    });
  }

  const product = productModel.findById(id);

  cartModel.findByIdAndUpdate;
};

const updateCart = async (req, res) => {
  try {
    const id = req.user._id;
    const { productId, quantity } = req.body;
    if (!productId) {
      return res.status(400).json({
        message: "Invalid product Id",
      });
    }
    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    if (quanitty > product.stock) {
      return res.status(400).json({
        message: "Requested quantity is not available",
      });
    }

    //Find User's Cart

    const cart = await cartModel.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({
        message: "Cart Not found",
      });
    }

    //Find product inside cart
    const cartItem = cart.items.find(
      (item) => item.product.toString() === productId,
    );

    if (!cartItem) {
      return res.status(404).json({
        message: "Product Not Found in Cart",
      });
    }

    //Update Quantity

    cartItem.quantity = quantity;

    await cart.save();

    return res.status(200).json({
      message: "Cart Updated Successfully",
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
