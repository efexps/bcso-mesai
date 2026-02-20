const cron = require("node-cron");
const User = require("../models/User");

module.exports = () => {
  cron.schedule("0 0 * * 1", async () => {
    await User.updateMany({}, { weeklyWork: 0 });
    console.log("Haftalık mesai sıfırlandı.");
  });
};