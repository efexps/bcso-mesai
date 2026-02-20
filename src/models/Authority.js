const mongoose = require("mongoose");

const authoritySchema = new mongoose.Schema({
  userId: { type: String, unique: true }
});

module.exports = mongoose.model("Authority", authoritySchema);