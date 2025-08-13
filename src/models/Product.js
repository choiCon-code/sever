const { Schema, model } = require("mongoose");


const productSchema = new Schema({
  title: String,
  slug: String,
  images: [String],
  price: Number,
  salePrice: Number,
  status: String, // Active | Inactive
  description: String,
  category: {
    type: Schema.Types.ObjectId,
    ref: "Category"
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});


module.exports = model("Product", productSchema);
