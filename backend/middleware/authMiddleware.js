// backend/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// ✅ Verify any logged-in user
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  if (!token)
    return res.status(401).json({ message: "Invalid authorization header" });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err)
      return res.status(403).json({ message: "Token is invalid or expired" });

    req.user = decoded; // attach user payload (id, role)
    next();
  });
};

// ✅ Verify user is organizer
export const verifyOrganizer = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role !== "organizer") {
      return res.status(403).json({ message: "Access denied: organizers only" });
    }
    next();
  });
};
