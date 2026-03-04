const express = require("express");
const {
  createProduct,
  getProducts,
  deleteProduct,
updateProduct

} = require("../controllers/productController");

const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createProduct);
router.get("/", getProducts);
router.put("/:id", protect, admin, updateProduct);
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;