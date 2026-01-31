const Order = require("../models/order.model");

// yangi buyurtma
exports.createOrder = async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: "xato" });
  }
};

// hamma buyurtmalar
exports.getOrders = async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
};

// bitta buyurtma
exports.getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: "topilmadi" });
  res.json(order);
};

// yangilash
exports.updateOrder = async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(order);
};

// ochirish
exports.deleteOrder = async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "ochirildi" });
};
