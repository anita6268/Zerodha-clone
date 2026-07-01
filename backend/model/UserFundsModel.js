const mongoose = require("mongoose");

const userFundsSchema = new mongoose.Schema({
  balance: {
    type: Number,
    default: 4043.1,
  },
});

const UserFundsModel = mongoose.model(
  "UserFunds",
  userFundsSchema
);

module.exports = { UserFundsModel };