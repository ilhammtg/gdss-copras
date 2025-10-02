import { Router } from "express";
import mongoose from "mongoose";
import { Session } from "./session.model.js";

const router = Router();

// ✅ Create new session
router.post("/", async (req, res) => {
  try {
    let { user_id, criteria, alternatives, result } = req.body;

    if (!user_id || !criteria || !alternatives || !result) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Pastikan user_id valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return res.status(400).json({ error: "Invalid user_id format" });
    }

    const session = await Session.create({
      user_id: new mongoose.Types.ObjectId(user_id),
      criteria,
      alternatives,
      result,
    });

    res.status(201).json(session);
  } catch (err: any) {
    console.error("❌ Error creating session:", err.message);
    res.status(500).json({ error: err.message || "Server error" });
  }
});

// ✅ Get all sessions for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid userId format" });
    }

    const sessions = await Session.find({ user_id: userId }).sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Server error" });
  }
});

// ✅ Get single session by id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid session id format" });
    }

    const session = await Session.findById(id);
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }

    res.json(session);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Server error" });
  }
});

// ✅ Delete session
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid session id format" });
    }

    const session = await Session.findByIdAndDelete(id);
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }

    res.json({ message: "Session deleted successfully" });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Server error" });
  }
});

export default router;
