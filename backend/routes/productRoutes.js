const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  togglePublish,
} = require("../controllers/productController");

// All product routes are protected
router.use(protect);

router.route("/").get(getProducts).post(createProduct);
router.route("/:id").put(updateProduct).delete(deleteProduct);
router.patch("/:id/publish", togglePublish);

module.exports = router;
