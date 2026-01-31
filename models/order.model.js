const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  customerName: String,

  productList: [
    {
      productName: String,
      quantity: Number,
      price: Number
    }
  ],

  totalAmount: Number,
  status: { type: String, default: "pending" },
  orderDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", OrderSchema);
