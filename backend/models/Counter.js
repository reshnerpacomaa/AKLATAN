const mongoose = require("mongoose");

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  value: { type: Number, default: 1027 }
});

module.exports = mongoose.model("Counter", counterSchema);
