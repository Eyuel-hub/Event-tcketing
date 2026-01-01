// src/services/ticketService.js
import API from "./api";

// 🎟️ Book tickets
export const bookTicket = async (payload) => {
  const res = await API.post("/tickets/book", payload);
  return res.data;
};

// 🧾 Get my tickets
export const getMyTickets = async () => {
  const res = await API.get("/tickets/my");
  return res.data;
};
