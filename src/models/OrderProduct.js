const { Schema, model } = require("mongoose");


const orderProductSchema = new Schema({
  cart: { type: Schema.Types.ObjectId, ref: "Cart" },
  product: { type: Schema.Types.ObjectId, ref: "Product" },
  quantity: Number,
  subtotal: Number,
});


module.exports = model("OrderProduct", orderProductSchema);
