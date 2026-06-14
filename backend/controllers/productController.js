const Product = require("../models/Product");

// ── GET /api/products ───────────────────────────────────────────────────
const getProducts = async (req, res) => {
  try {
    const { published } = req.query; // optional filter: ?published=true|false

    const filter = { owner: req.user._id };
    if (published !== undefined) {
      filter.published = published === "true";
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: products.length, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /api/products ──────────────────────────────────────────────────
const createProduct = async (req, res) => {
  try {
    const { name, type, stock, mrp, sellingPrice, brandName, images, exchangeEligible } = req.body;

    // Validate required fields
    const missing = [];
    if (!name) missing.push("name");
    if (!type) missing.push("type");
    if (stock === undefined || stock === "") missing.push("stock");
    if (!mrp) missing.push("mrp");
    if (!sellingPrice) missing.push("sellingPrice");
    if (!brandName) missing.push("brandName");

    if (missing.length) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(", ")}`,
      });
    }

    const product = await Product.create({
      owner: req.user._id,
      name,
      type,
      stock: Number(stock),
      mrp: Number(mrp),
      sellingPrice: Number(sellingPrice),
      brandName,
      images: images || [],
      exchangeEligible: exchangeEligible || "Yes",
    });

    res.status(201).json({ success: true, product });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PUT /api/products/:id ───────────────────────────────────────────────
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, owner: req.user._id });

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const allowedFields = ["name", "type", "stock", "mrp", "sellingPrice", "brandName", "images", "exchangeEligible"];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = field === "stock" || field === "mrp" || field === "sellingPrice"
          ? Number(req.body[field])
          : req.body[field];
      }
    });

    await product.save();
    res.json({ success: true, product });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── DELETE /api/products/:id ────────────────────────────────────────────
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PATCH /api/products/:id/publish ────────────────────────────────────
const togglePublish = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, owner: req.user._id });

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    product.published = !product.published;
    await product.save();

    res.json({
      success: true,
      published: product.published,
      message: product.published ? "Product published" : "Product unpublished",
      product,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct, togglePublish };
