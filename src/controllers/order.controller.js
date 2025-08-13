const Order = require("../models/Order");
const Cart = require("../models/Cart");

module.exports = {
  async checkout(req, res) {
    const { fullname, phone, address, email } = req.body;
    console.log(fullname, phone, address, email);
    const order = await Order.create({
      user: req.user._id,
      name: fullname,
      phone,
      address,
      email,
    });

    res.status(200).json({ message: "Create order success",  order});
  }
}
