const { Schema, model } = require("mongoose");


const categorySchema = new Schema({
  name: String,
  slug: String,
  banner: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});


module.exports = model("Category", categorySchema);
