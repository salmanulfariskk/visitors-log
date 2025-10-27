import express from "express";
import multer from "multer";
import Visitor from "../models/visitor.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, reasonOfVisit, contactNo, date, time } = req.body;
    const image = req.file ? req.file.filename : null;

    const visitor = new Visitor({
      name,
      reasonOfVisit,
      contactNo,
      date,
      time,
      image,
    });

    await visitor.save();
    res.json(visitor);
  } catch (error) {
    res.status(500).json({ message: "Error adding visitor", error });
  }
});

router.get("/", async (req, res) => {
  try {
    const { date, keyword } = req.query;
    const filter = {};

    if (date) filter.date = date;
    if (keyword) {
      filter.$or = [
        { name: new RegExp(keyword, "i") },
        { reasonOfVisit: new RegExp(keyword, "i") },
      ];
    }

    const visitors = await Visitor.find(filter);
    res.json(visitors);
  } catch (error) {
    res.status(500).json({ message: "Error fetching visitors", error });
  }
});

export default router;
