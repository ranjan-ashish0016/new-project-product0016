const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // email OR phone — at least one is required
    email: {
      type: String,
      lowercase: true,
      trim: true,
      sparse: true, // allows multiple null values
    },
    phone: {
      type: String,
      trim: true,
      sparse: true,
    },
    otp: {
      code: { type: String },
      expiresAt: { type: Date },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Ensure at least one identifier exists
userSchema.pre("validate", function (next) {
  if (!this.email && !this.phone) {
    return next(new Error("Either email or phone is required"));
  }
  next();
});

module.exports = mongoose.model("User", userSchema);
