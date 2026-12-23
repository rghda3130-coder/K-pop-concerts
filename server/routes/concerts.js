
import express from "express";
import Concert from "../models/Concert.js";
import requireAuth from "../middleware/requireAuth.js";

const router = express.Router();

// Get all concerts
router.get("/", async (req, res) => {
  try {
    const concerts = await Concert.find();
    res.json(concerts);
  } catch (error) {
    res.status(500).json({ message: "Error getting concerts" });
  }
});

// Get one concert
router.get("/:id", async (req, res) => {
  try {
    const concert = await Concert.findById(req.params.id);

    if (!concert) {
      return res.status(404).json({ message: "Concert not found" });
    }

    res.json(concert);
  } catch (error) {
    res.status(500).json({ message: "Error getting concert" });
  }
});

// Add concert
router.post("/", requireAuth, async (req, res) => {
  try {
    const concert = await Concert.create({
      ...req.body,
      owner: req.userId
    });

    res.status(201).json(concert);
  } catch (error) {
    res.status(400).json({ message: "Error adding concert" });
  }
});

// Update concert
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const concert = await Concert.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
     {
  ...req.body,
  owner: req.userId
},
      { new: true, runValidators: true }
    );

    if (!concert) {
      return res.status(404).json({ message: "Concert not found" });
    }

    res.json(concert);
  } catch (error) {
    res.status(400).json({ message: "Error updating concert" });
  }
});

// Delete concert
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const concert = await Concert.findOneAndDelete({
      _id: req.params.id,
      owner: req.userId
    });

    if (!concert) {
      return res.status(404).json({ message: "Concert not found" });
    }

    res.json({ message: "Concert deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting concert" });
  }
});

export default router;
