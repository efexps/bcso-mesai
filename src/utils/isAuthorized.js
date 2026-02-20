const Authority = require("../models/Authority");
module.exports = async (userId) => {
  const found = await Authority.findOne({ userId });
  return !!found;
};