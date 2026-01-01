// backend/controllers/ticketController.js
import pool from "../db.js";
import QRCode from "qrcode";

/**
 * 🎟️ Book tickets (supports MULTIPLE seats in one request)
 * Body:
 * {
 *   eventId: number,
 *   seats: string[]   // e.g. ["A1", "A2"]
 * }
 */
export const bookTicket = async (req, res) => {
  const { eventId, seats } = req.body;
  const userId = req.user.id;

  if (!eventId) {
    return res.status(400).json({ message: "Event ID is required" });
  }

  if (!Array.isArray(seats) || seats.length === 0) {
    return res.status(400).json({ message: "No seats selected" });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const tickets = [];

    for (const seat of seats) {
      // Check seat
      const [existing] = await connection.query(
        "SELECT id FROM tickets WHERE event_id = ? AND seat_number = ?",
        [eventId, seat]
      );

      if (existing.length > 0) {
        throw new Error(`Seat ${seat} is already booked`);
      }

      const qrData = `${userId}-${eventId}-${seat}-${Date.now()}`;
      const qrCode = await QRCode.toDataURL(qrData);

      const [result] = await connection.query(
        "INSERT INTO tickets (user_id, event_id, seat_number, qr_code) VALUES (?, ?, ?, ?)",
        [userId, eventId, seat, qrCode]
      );

      tickets.push({
        id: result.insertId,
        seat,
        qrCode,
      });
    }

    await connection.commit();

    res.status(201).json({
      message: "Tickets booked successfully",
      tickets,
    });
  } catch (err) {
    await connection.rollback();
    res.status(400).json({ message: err.message });
  } finally {
    connection.release();
  }
};


/**
 * 🧾 Get logged-in user's tickets
 */
export const getMyTickets = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT 
        t.id,
        t.seat_number,
        t.qr_code,
        t.purchased_at,
        e.title AS event_title,
        e.venue,
        e.date
       FROM tickets t
       JOIN events e ON t.event_id = e.id
       WHERE t.user_id = ?
       ORDER BY t.purchased_at DESC`,
      [req.user.id]
    );

    res.json(rows);
  } catch (err) {
    console.error("❌ Load tickets error:", err);
    res.status(500).json({ message: "Failed to load tickets" });
  }
};
