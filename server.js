const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const sequelize = require("./config/db");
const Recording = require("./models/Recording");

require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Routes
app.post("/api/recordings", upload.single("recording"), async (req, res) => {
  try {
    const file = req.file;
    const recording = await Recording.create({
      filename: file.filename,
      size: file.size,
      url: `/uploads/${file.filename}`,
    });
    res.json({ success: true, recording });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get("/api/recordings", async (req, res) => {
  const recordings = await Recording.findAll({ order: [["createdAt", "DESC"]] });
  res.json(recordings);
});

app.get("/api/recordings/:id", async (req, res) => {
  const rec = await Recording.findByPk(req.params.id);
  if (!rec) return res.status(404).json({ error: "Not found" });
  res.redirect(rec.url);
});

// Start server
sequelize.sync().then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`Server running on http://localhost:${process.env.PORT}`)
  );
});
