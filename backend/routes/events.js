import express from "express";
import upload from "../middleware/upload.js";
import { createEvent } from "../controllers/eventController.js";

const router = express.Router();

router.post("/", upload.single("poster"), createEvent);

export default router;
