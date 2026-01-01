// backend/controllers/organizerController.js
import pool from "../db.js";

// 📊 Fetch organizer's events
export const getOrganizerEvents = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM events WHERE organizer_id = ?", [req.user.id]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch events" });
  }
};

// 🗑️ Delete event
export const deleteOrganizerEvent = async (req, res) => {
  try {
    await pool.query("DELETE FROM events WHERE id = ? AND organizer_id = ?", [
      req.params.id,
      req.user.id,
    ]);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting event" });
  }
};
