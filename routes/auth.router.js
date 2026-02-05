import express from "express";
import {
  registerUser,
  loginUser,
  getUsers,
} from "../controllers/auth.controller.js";

import { protect, adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", protect, adminOnly, getUsers);

export default router;
