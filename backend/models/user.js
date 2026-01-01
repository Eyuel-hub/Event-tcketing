// backend/models/User.js
import pool from "./db.js";

const User = {
  // Create new user
  async createUser({ name, email, password, role }) {
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, password, role || "user"]
    );
    return result.insertId;
  },

  // Find user by email
  async findByEmail(email) {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0];
  },

  // Find user by ID
  async findById(id) {
    const [rows] = await pool.query("SELECT id, name, email, role FROM users WHERE id = ?", [id]);
    return rows[0];
  },
};

export default User;
