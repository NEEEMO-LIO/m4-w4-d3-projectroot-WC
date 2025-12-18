require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const bcrypt = require("bcrypt");

const User = require("./models/User");

const app = express();

/** Config / Defaults */
const PORT = Number(process.env.PORT || 5050);
const MONGODB_URI = process.env.MONGODB_URI;
const SESSION_SECRET = process.env.SESSION_SECRET || "dev_secret_change_me";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

/** Guard rails */
if (!MONGODB_URI) {
  console.error(
    "Missing MONGODB_URI in server/.env. Example:\nMONGODB_URI=mongodb://127.0.0.1:27017/StageCraftHub"
  );
  process.exit(1);
}

if (!SESSION_SECRET) {
  console.error("Missing SESSION_SECRET in server/.env");
  process.exit(1);
}

/** Middleware */
app.use(express.json());

// CORS (Vue SPA -> Express API + cookies)
app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Express 5-safe preflight handler (no wildcard patterns)
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// Session (cookies) stored in MongoDB
app.use(
  session({
    name: "sid",
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: MONGODB_URI,
      ttl: 60 * 60 * 24 * 7, // 7 days
    }),
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // set true ONLY after HTTPS deployment
      maxAge: 1000 * 60 * 60, // 1 hour
    },
  })
);

/** Helpers */
function requireLogin(req, res, next) {
  if (!req.session?.userId) {
    return res.status(401).json({ ok: false, message: "Not logged in" });
  }
  next();
}

/** Routes */

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    time: new Date().toISOString(),
    origin: CLIENT_ORIGIN,
  });
});

// SIGNUP: store form data into MongoDB
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body || {};

    if (!username || !email || !password) {
      return res.status(400).json({ ok: false, message: "Missing fields" });
    }

    const normalizedEmail = String(email).toLowerCase().trim();

    const exists = await User.findOne({ email: normalizedEmail });
    if (exists) {
      return res.status(409).json({ ok: false, message: "Email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      username: String(username).trim(),
      email: normalizedEmail,
      passwordHash,
    });

    // Auto-login after signup
    req.session.userId = user._id.toString();

    return res.status(201).json({
      ok: true,
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ ok: false, message: "Server error" });
  }
});

// LOGIN: verify user, create session
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ ok: false, message: "Missing fields" });
    }

    const normalizedEmail = String(email).toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ ok: false, message: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ ok: false, message: "Invalid credentials" });
    }

    req.session.userId = user._id.toString();

    return res.json({
      ok: true,
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ ok: false, message: "Server error" });
  }
});

// ME: check session
app.get("/api/auth/me", requireLogin, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId).select("username email");
    return res.json({ ok: true, user });
  } catch (err) {
    console.error("Me error:", err);
    return res.status(500).json({ ok: false, message: "Server error" });
  }
});

// LOGOUT: destroy session
app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("sid");
    return res.json({ ok: true });
  });
});

/** Start */
async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`API listening on ${PORT}`);
      console.log(`Allowed client origin: ${CLIENT_ORIGIN}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
