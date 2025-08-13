const { Schema, model } = require("mongoose");


const userSchema = new Schema({
  firstName: String,
  lastName: String,
  gender: String,
  birthday: Date,
  email: String,
  password: String,
  role: Number,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});


module.exports = model("User", userSchema);
