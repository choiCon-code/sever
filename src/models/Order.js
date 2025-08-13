const { Schema, model } = require("mongoose");


const orderSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User" },
  name: String,
  phone: String,
  address: String,
  paymentMethod: String,
  total: Number,
  products: [{ type: Schema.Types.ObjectId, ref: "OrderProduct" }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});


module.exports = model("Order", orderSchema);
