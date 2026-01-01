// backend/routes/organizerRoutes.js
import express from "express";
import {
  getOrganizerEvents,
  deleteOrganizerEvent,
} from "../controllers/organizerController.js";
import { verifyOrganizer } from "../middleware/authMiddleware.js";

const router = express.Router();

// 📊 Organizer dashboard routes
router.get("/events", verifyOrganizer, getOrganizerEvents);
router.delete("/events/:id", verifyOrganizer, deleteOrganizerEvent);

export default router;
