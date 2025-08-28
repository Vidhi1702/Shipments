import mongoose, { mongo, Schema } from "mongoose";

export const payload = new mongoose.Schema({
  parent_location_code: {
    type: String,
  },
  location_code: {
    type: String,
    required: true,
    unique: true,
  },
});

export const inventory_check = new mongoose.Schema({
  warehouse_code: {
    type: String,
  },
  transaction_date: {
    type: String,
  },
  products: {
    product_code: {
      type: String,
    },
    quantity: {
      type: Number,
    },
    volume: {
      type: Number,
    },
    location_code: {
      type: String,
      required: true,
      unique: true,
    },
  },
});
