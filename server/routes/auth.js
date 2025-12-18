const express = require("express");
const bcrypt = require("bcrypt");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");

const router = express.Router();

function safeUser(u) {
  return { id: u._id, username: u.username, email: u.email, createdAt: u.createdAt };
}

// POST /api/auth/signup
router.post(
  "/signup",
  [
    body("username").trim().isLength({ min: 3 }).withMessage("Username must be at least 3 characters."),
    body("email").trim().isEmail().withMessage("Invalid email."),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters."),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ ok: false, errors: errors.array() });

    const { username, email, password } = req.body;

    const existing = await User.findOne({
      $or: [{ username }, { email: email.toLowerCase() }],
    });
    if (existing) {
      return res.status(409).json({ ok: false, message: "Username or email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash });

    // session login
    req.session.userId = user._id.toString();

    res.json({ ok: true, user: safeUser(user) });
  }
);

// POST /api/auth/login
router.post(
  "/login",
  [
    body("email").trim().isEmail().withMessage("Invalid email."),
    body("password").isLength({ min: 1 }).withMessage("Password is required."),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ ok: false, errors: errors.array() });

    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ ok: false, message: "Invalid email or password." });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ ok: false, message: "Invalid email or password." });

    req.session.userId = user._id.toString();

    res.json({ ok: true, user: safeUser(user) });
  }
);

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("sid");
    res.json({ ok: true });
  });
});

// GET /api/auth/me
router.get("/me", async (req, res) => {
  if (!req.session.userId) return res.json({ ok: true, user: null });

  const user = await User.findById(req.session.userId);
  if (!user) return res.json({ ok: true, user: null });

  res.json({ ok: true, user: safeUser(user) });
});

module.exports = router;
