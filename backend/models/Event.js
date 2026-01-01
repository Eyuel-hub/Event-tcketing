// backend/models/Event.js
import pool from "./db.js";

const Event = {
  async getAll() {
    const [rows] = await pool.query("SELECT * FROM events ORDER BY date ASC");
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query("SELECT * FROM events WHERE id = ?", [id]);
    return rows[0];
  },

  async create({ title, description, date, venue, price, organizer_id, poster }) {
    const [result] = await pool.query(
      "INSERT INTO events (title, description, date, venue, price, organizer_id, poster) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [title, description, date, venue, price, organizer_id, poster]
    );
    return result.insertId;
  },

  async delete(id, organizer_id) {
    const [result] = await pool.query(
      "DELETE FROM events WHERE id = ? AND organizer_id = ?",
      [id, organizer_id]
    );
    return result.affectedRows;
  },

  async getByOrganizer(organizer_id) {
    const [rows] = await pool.query("SELECT * FROM events WHERE organizer_id = ?", [organizer_id]);
    return rows;
  },
};

export default Event;
