const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// 🔗 CONNECT DATABASE
mongoose.connect("mongodb://127.0.0.1:27017/webgen")
  .then(() => console.log("Database Connected ✅"))
  .catch(err => console.log(err));

// 📦 CREATE SCHEMA
const Website = mongoose.model("Website", {
  name: String,
  role: String,
  bio: String,
  image: String
});

// 📥 SAVE DATA
app.post("/save", async (req, res) => {
  try {
    const newSite = new Website(req.body);
    await newSite.save();

    res.json({ message: "Saved to database ✅" });
  } catch (error) {
    res.status(500).json({ error: "Error saving data" });
  }
});

// 📤 GET DATA
app.get("/websites", async (req, res) => {
  const data = await Website.find();
  res.json(data);
});

// ▶️ START SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000");
});