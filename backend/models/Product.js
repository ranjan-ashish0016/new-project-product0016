const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Product type is required"],
      enum: ["Foods", "Electronics", "Clothes", "Beauty Products", "Others"],
    },
    stock: {
      type: Number,
      required: [true, "Quantity stock is required"],
      min: [0, "Stock cannot be negative"],
    },
    mrp: {
      type: Number,
      required: [true, "MRP is required"],
      min: [0, "MRP cannot be negative"],
    },
    sellingPrice: {
      type: Number,
      required: [true, "Selling price is required"],
      min: [0, "Selling price cannot be negative"],
    },
    brandName: {
      type: String,
      required: [true, "Brand name is required"],
      trim: true,
    },
    // Images stored as base64 data-URIs or external URLs
    images: {
      type: [String],
      default: [],
    },
    exchangeEligible: {
      type: String,
      enum: ["Yes", "No"],
      default: "Yes",
    },
    published: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Virtual for total image count
productSchema.virtual("imageCount").get(function () {
  return this.images.length;
});

productSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);
