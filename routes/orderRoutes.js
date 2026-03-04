const express = require("express");
const {
  getAllOrders,
  markOrderDelivered,createOrder,
} = require("../controllers/orderController");

const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// GET all orders (Admin)
router.get("/", protect, admin, getAllOrders);

// Mark delivered (Admin)
router.put("/:id", protect, admin, markOrderDelivered);

router.post("/", protect, createOrder);

module.exports = router;