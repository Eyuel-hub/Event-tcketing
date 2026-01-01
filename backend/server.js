// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// Routes
import authRoutes from "./routes/authRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import organizerRoutes from "./routes/organizerRoutes.js";

// Error handler
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS: allow your dev origins (add more if needed)
const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://192.168.56.1:3000",
];
app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (like curl/postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error("CORS: Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// ensure uploads folder exists and serve static files
const uploadsDir = path.join(__dirname, "uploads");
const postersDir = path.join(uploadsDir, "posters");

if (!fs.existsSync(postersDir)) {
  fs.mkdirSync(postersDir, { recursive: true });
}

// serve entire uploads folder under '/uploads'
app.use("/uploads", express.static(uploadsDir));

// mount API routes (order doesn't matter but keep consistent)
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/organizer", organizerRoutes);

// simple health route
app.get("/", (req, res) => {
  res.send("🎫 Event Ticketing API is running successfully!");
});

// global error handler (should be last)
app.use(errorHandler);

// start server and print mounted route list for debugging
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running on: http://localhost:${PORT}`);
  // print registered routes (basic)
  try {
    const routes = [];
    app._router.stack.forEach((middleware) => {
      if (middleware.route) {
        // routes registered directly on the app
        const method = Object.keys(middleware.route.methods)[0].toUpperCase();
        routes.push(`${method} ${middleware.route.path}`);
      } else if (middleware.name === "router") {
        // router middleware
        middleware.handle.stack.forEach((handler) => {
          if (handler.route) {
            const method = Object.keys(handler.route.methods)[0].toUpperCase();
            routes.push(`${method} ${handler.route.path} (router)`);
          }
        });
      }
    });
    console.log("🔍 Registered routes:");
    routes.forEach((r) => console.log("   ", r));
  } catch (err) {
    // non-fatal
  }
});

export default server;
