import express from "express";
import multer from "multer";
import path from "path";
import db from "../config/db.js"; // adjust path if your db connection file is elsewhere

const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // make sure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// POST: Add Tea Variety
router.post("/", upload.single("tea_variety_pic"), (req, res) => {
  const {
    tea_variety_name,
    water_managment,
    fertilizer,
    wind,
    plucking,
    temperature_range,
    rainfall_range,
    formative_purning,
    planting
  } = req.body;

  const tea_variety_pic = req.file ? req.file.filename : null;

  if (!tea_variety_pic) {
    return res.status(400).json({ error: "Image upload failed" });
  }

  const sql = `
    INSERT INTO tea_variety (
      tea_variety_name, 
      water_managment, 
      fertilizer, 
      wind, 
      plucking, 
      temperature_range, 
      rainfall_range, 
      formative_purning, 
      planting, 
      tea_variety_pic
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      tea_variety_name,
      water_managment,
      fertilizer,
      wind,
      plucking,
      temperature_range,
      rainfall_range,
      formative_purning,
      planting,
      tea_variety_pic
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Database error" });
      }
      res.status(200).json({ message: "Tea variety added successfully" });
    }
  );
});

export default router;
