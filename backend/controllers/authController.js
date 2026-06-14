const jwt = require("jsonwebtoken");
const User = require("../models/User");
const nodemailer = require("nodemailer");

// Helpers
const generateOtp = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

const isEmail = (str) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
const isPhone = (str) => /^\+?[\d\s\-]{7,15}$/.test(str);

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const emailConfigured = Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);

// Gmail Transporter
const transporter = emailConfigured
  ? nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  : null;

// ── POST /api/auth/send-otp ─────────────────────────────────────────────
const sendOtp = async (req, res) => {
  try {
    const { identifier } = req.body;

    if (!identifier) {
      return res.status(400).json({
        success: false,
        message: "Email or phone is required",
      });
    }

    const trimmed = identifier.trim();

    if (!isEmail(trimmed) && !isPhone(trimmed)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email or phone number",
      });
    }

    const query = isEmail(trimmed)
      ? { email: trimmed }
      : { phone: trimmed };

    let user = await User.findOne(query);

    if (!user) {
      user = await User.create(
        isEmail(trimmed)
          ? { email: trimmed }
          : { phone: trimmed }
      );
    }

    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    user.otp = {
      code: otp,
      expiresAt,
    };

    await user.save();

    // Send OTP Email
    if (isEmail(trimmed)) {
      if (!emailConfigured) {
        console.warn("EMAIL_USER/EMAIL_PASS not configured. OTP will not be emailed.", otp);
      } else {
        try {
          await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: trimmed,
            subject: "OTP Verification",
            html: `
              <h2>Your OTP Code</h2>
              <h1>${otp}</h1>
              <p>This OTP is valid for 5 minutes.</p>
            `,
          });
        } catch (mailErr) {
          console.warn("Failed to send OTP email:", mailErr?.message || mailErr);
          if (process.env.NODE_ENV === "production") {
            throw mailErr;
          }
        }
      }
    }

    res.json({
      success: true,
      message: "OTP generated successfully",
      devOtp: process.env.NODE_ENV !== "production" ? otp : undefined,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ── POST /api/auth/verify-otp ───────────────────────────────────────────
const verifyOtp = async (req, res) => {
  try {
    const { identifier, otp } = req.body;

    if (!identifier || !otp) {
      return res.status(400).json({
        success: false,
        message: "Identifier and OTP are required",
      });
    }

    const trimmed = identifier.trim();

    const query = isEmail(trimmed)
      ? { email: trimmed }
      : { phone: trimmed };

    const user = await User.findOne(query);

    if (!user || !user.otp?.code) {
      return res.status(400).json({
        success: false,
        message: "Please request an OTP first",
      });
    }

    if (user.otp.expiresAt < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one",
      });
    }

    if (user.otp.code !== otp.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    user.otp = undefined;
    user.isVerified = true;

    await user.save();

    const token = signToken(user._id);

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ── GET /api/auth/me ────────────────────────────────────────────────────
const getMe = async (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      phone: req.user.phone,
    },
  });
};

module.exports = {
  sendOtp,
  verifyOtp,
  getMe,
};
