import mongoose from "mongoose";

const userFundsSchema = new mongoose.Schema({
  balance: {
    type: Number,
    default: 4043.1,
  },
});

export const UserFundsModel = mongoose.model(
  "UserFunds",
  userFundsSchema
);