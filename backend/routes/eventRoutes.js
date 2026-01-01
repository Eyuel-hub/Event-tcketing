import express from "express";
import {
  getAllEvents,
  getEventById,
  createEvent,
  deleteEvent,
} from "../controllers/eventController.js";
import { verifyOrganizer } from "../middleware/authMiddleware.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const router = express.Router();

// 🖼 Multer setup for event poster uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure upload directory exists
const uploadDir = path.join(__dirname, "../uploads/posters");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Add unique filename with timestamp
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// 🌍 Public routes
router.get("/", getAllEvents); // ✅ Get all events
router.get("/:id", getEventById); // ✅ Get event by ID

// 🧑‍💼 Organizer-only routes
router.post("/", verifyOrganizer, upload.single("poster"), createEvent); // ✅ Create event with poster upload
router.delete("/:id", verifyOrganizer, deleteEvent); // ✅ Delete event

export default router;
