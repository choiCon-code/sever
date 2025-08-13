const Cart = require("../models/Cart");

module.exports = {
  async getCart(req, res) {
    const data = await Cart
      .find({ userId: req.user._id })
      .populate('productId', '_id title images price salePrice status category');
    res.send({
      data: data
    });
  },
  async addToCart(req, res) {
    const { productId, quantity } = req.body;
    const userId = req.user._id;


    const row = await Cart.findOne({
      userId: userId,
      productId: productId
    });

    if(row) {
      // update quantity
      await Cart.updateOne({
        _id: row._id
      }, {
        $set: {
          quantity: row.quantity + quantity
        }
      });
    } else {
      await Cart.create({
        userId: userId,
        productId: productId,
        quantity,
      });
    }



    res.send({
      message: 'OK'
    });
  },
  async updateQuantityCart(req, res) {
    const { id } = req.params;
    const { quantity } = req.body;

    if(quantity <= 0) {
      await Cart.deleteOne({
        _id: id
      });
    } else {
      await Cart.updateOne({
        _id: id
      }, {
        $set: {
          quantity
        }
      });
    }


    res.send({
      message: 'OK'
    });
  }
};
