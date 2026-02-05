import express from "express";
import {
  getGalleryItems,
  getGalleryItem,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from "../controllers/gallery.controller.js";
import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", getGalleryItems);
router.get("/:id", getGalleryItem);
router.post("/", protect, adminOnly, createGalleryItem);
router.put("/:id", protect, adminOnly, updateGalleryItem);
router.delete("/:id", protect, adminOnly, deleteGalleryItem);

export default router;
