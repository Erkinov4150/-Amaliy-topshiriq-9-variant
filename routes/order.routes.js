const router = require("express").Router();
const order = require("../controllers/order.controller");

router.post("/", order.createOrder);
router.get("/", order.getOrders);
router.get("/:id", order.getOrder);
router.put("/:id", order.updateOrder);
router.delete("/:id", order.deleteOrder);

module.exports = router;
