import pool from "../db.js";
import path from "path";
import { fileURLToPath } from "url";

// 🧭 For resolving paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🌍 Get all events (Public)
export const getAllEvents = async (req, res) => {
  try {
    // Fetch events ordered by date
    const [rows] = await pool.query("SELECT * FROM events ORDER BY date ASC");

    // Add full URL for poster paths
    const events = rows.map((event) => ({
      ...event,
      poster: event.poster
        ? `http://localhost:5000/uploads/posters/${path.basename(event.poster)}`
        : null,
    }));

    return res.status(200).json(events);
  } catch (err) {
    console.error("❌ Error fetching events:", err);
    return res.status(500).json({ message: "Failed to fetch events" });
  }
};

// 🔍 Get single event by ID
export const getEventById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM events WHERE id = ?", [
      req.params.id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Event not found" });
    }

    const event = rows[0];
    event.poster = event.poster
      ? `http://localhost:5000/uploads/posters/${path.basename(event.poster)}`
      : null;

    return res.status(200).json(event);
  } catch (err) {
    console.error("❌ Error fetching event:", err);
    return res.status(500).json({ message: "Error fetching event" });
  }
};

// ✏️ Organizer: Create new event
export const createEvent = async (req, res) => {
  const { title, venue, date, price, description } = req.body;
  const poster = req.file ? req.file.filename : null;
const posterPath = `/uploads/posters/${req.file.filename}`;
  // 🧩 Check authentication
  if (!req.user || !req.user.id) {
    return res.status(401).json({ message: "Unauthorized: Organizer not found" });
  }

  // 🧾 Validate input
  if (!title || !venue || !date || !price) {
    return res.status(400).json({ message: "Missing required event fields" });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO events (organizer_id, title, venue, date, price, description, poster)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, title, venue, date, price, description, poster]
    );

    // Return created event info
    return res.status(201).json({
      message: "✅ Event created successfully",
      eventId: result.insertId,
    });
  } catch (err) {
    console.error("❌ Error creating event:", err);
    return res.status(500).json({ message: "Failed to create event" });
  }
};

// 🗑️ Organizer: Delete event
export const deleteEvent = async (req, res) => {
  if (!req.user || !req.user.id) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const [result] = await pool.query(
      "DELETE FROM events WHERE id = ? AND organizer_id = ?",
      [req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "Event not found or not authorized" });
    }

    return res.json({ message: "🗑️ Event deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting event:", err);
    return res.status(500).json({ message: "Failed to delete event" });
  }
};
