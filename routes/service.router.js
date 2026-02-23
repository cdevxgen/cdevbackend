import express from "express";
import {
  getServices,
  getService,
  getServiceByServiceId,
  createService,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";

const router = express.Router();

// Public APIs
router.get("/", getServices);
router.get("/by-service-id/:serviceId", getServiceByServiceId);
router.get("/:id", getService);

// CRUD
router.post("/", createService);
router.put("/:id", updateService);
router.delete("/:id", deleteService);

export default router;
