import express from "express";
import {
  createAnnadata,
  getAllAnnadata,
  getAnnadataById,
  updateAnnadataStatus,
  deleteAnnadata,
} from "../controllers/annadata.controller.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public
router.post("/", createAnnadata);

// Admin
router.get("/", protect, adminOnly, getAllAnnadata);
router.get("/:id", protect, adminOnly, getAnnadataById);
router.put("/:id/status", protect, adminOnly, updateAnnadataStatus);
router.delete("/:id", protect, adminOnly, deleteAnnadata);

export default router;
