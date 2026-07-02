import { Schema } from "mongoose";

export const WatchlistSchema = new Schema({
  name: String,
  price: Number,
  percent: String,
  isDown: Boolean,
});