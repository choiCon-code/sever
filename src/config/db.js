const { default: mongoose } = require("mongoose");

const db = mongoose.connect(process.env.DB_URL);

db.then(() => {
  console.log("Database connected");
});

module.exports = db;
