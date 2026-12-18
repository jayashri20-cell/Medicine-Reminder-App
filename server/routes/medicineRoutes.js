
const express = require("express");
const Medicine = require("../models/Medicine");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ADD MEDICINE
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { medicineName, dosage, date, time, notes } = req.body;

    if (!medicineName || !dosage || !date || !time) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const medicine = await Medicine.create({
      medicineName,
      dosage,
      date,
      time,
      notes,
      user: req.userId,
    });

    res.status(201).json({
      message: "Medicine added successfully",
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add medicine",
    });
  }
});

// GET ALL MEDICINES
router.get("/", authMiddleware, async (req, res) => {
  try {
    const medicines = await Medicine.find({
      user: req.userId,
    }).sort({ date: 1, time: 1 });

    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch medicines",
    });
  }
});

// GET SINGLE MEDICINE
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    res.status(200).json(medicine);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch medicine",
    });
  }
});

// UPDATE MEDICINE
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      req.body,
      { new: true, runValidators: true }
    );

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    res.status(200).json({
      message: "Medicine updated successfully",
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update medicine",
    });
  }
});

// DELETE MEDICINE
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    res.status(200).json({
      message: "Medicine deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete medicine",
    });
  }
});

// MARK MEDICINE AS TAKEN
router.patch("/:id/taken", authMiddleware, async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      { status: "Taken" },
      { new: true }
    );

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    res.status(200).json({
      message: "Medicine marked as Taken",
      medicine,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update medicine status",
    });
  }
});

module.exports = router;
