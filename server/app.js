require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;

const app = express();

// basics 
app.use(express.json());

// IMPORTANT: allow cookies across client<->server
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
  })
);

// session (cookies)
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60, 
      sameSite: 'lax',
      secure: false, 
    },
  })
);

// health check 
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// start 
async function start() {
  await mongoose.connect(process.env.MONGODB_URI);
  const port = process.env.PORT || 5050;
  app.listen(port, () => console.log(`API listening on ${port}`));
}

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
