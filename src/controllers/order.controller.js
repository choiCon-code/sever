const Order = require("../models/Order");
const Cart = require("../models/Cart");

module.exports = {
  async checkout(req, res) {
    const { name, phone, address, paymentMethod } = req.body;


    const cart = await Cart.find({ userId: req.user._id })
      .populate('productId');


    res.send({
      cart
    });
  }
}
