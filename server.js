const express = require("express");
const mongoose = require("mongoose");
const ShortUrl = require("./models/shortUrl");
require("dotenv").config();

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
app.get("/", async (req, res) => {
  const shortUrls = await ShortUrl.find();
  res.json(shortUrls);
});

app.post("/shorten", async (req, res) => {
  const shortUrl = await ShortUrl.create({ full: req.body.fullUrl });
  res.json(shortUrl);
});

app.get("/:shortId", async (req, res) => {
  const shortUrl = await ShortUrl.findOne({ short: req.params.shortId });
  if (!shortUrl) return res.sendStatus(404);

  shortUrl.clicks++;
  shortUrl.save();
  res.redirect(shortUrl.full);
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));