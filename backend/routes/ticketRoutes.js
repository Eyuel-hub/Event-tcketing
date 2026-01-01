// backend/routes/ticketRoutes.js
import express from "express";
import {
  bookTicket,
  getMyTickets,
} from "../controllers/ticketController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🎟️ Book ticket
router.post("/book", verifyToken, bookTicket);

// 🧾 Get user’s own tickets
router.get("/my", verifyToken, getMyTickets);

export default router;
