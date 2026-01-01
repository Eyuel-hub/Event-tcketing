// backend/models/Ticket.js
import pool from "./db.js";

const Ticket = {
  async create({ user_id, event_id, seat_number, qr_code }) {
    const [result] = await pool.query(
      "INSERT INTO tickets (user_id, event_id, seat_number, qr_code) VALUES (?, ?, ?, ?)",
      [user_id, event_id, seat_number, qr_code]
    );
    return result.insertId;
  },

  async getByUser(user_id) {
    const [rows] = await pool.query(
      `SELECT t.id, t.qr_code, t.seat_number, e.title, e.date, e.venue
       FROM tickets t
       JOIN events e ON t.event_id = e.id
       WHERE t.user_id = ?`,
      [user_id]
    );
    return rows;
  },
};

export default Ticket;
