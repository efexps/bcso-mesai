const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  totalWork: { type: Number, default: 0 },
  weeklyWork: { type: Number, default: 0 },
  sessionStart: { type: Number, default: null },
  breakStart: { type: Number, default: null },
  accumulatedBreak: { type: Number, default: 0 }
});

module.exports = mongoose.model("User", userSchema);