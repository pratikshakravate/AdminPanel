import express from "express";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verifyToken, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.delete("/:id", verifyToken, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

export default router;