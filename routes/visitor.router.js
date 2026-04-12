import express from "express";

import { addVisitor, getVisitors } from "../controllers/visitor.controller.js";

const router = express.Router();

// increase visitor
router.post("/visit", addVisitor);

// get total visitors
router.get("/", getVisitors);

export default router;
