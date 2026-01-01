// src/services/eventService.js
import API from "./api";

// 🌍 Get all events (for homepage)
export const getAllEvents = async () => {
  const res = await API.get("/events");
  return res.data;
};

// 🔍 Get single event by ID
export const getEventById = async (id) => {
  const res = await API.get(`/events/${id}`);
  return res.data;
};

// ✏️ Organizer: Create new event
export const createEvent = async (formData) => {
  const res = await API.post("/events", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};


// 🗑️ Organizer: Delete event
export const deleteEvent = async (id) => {
  const res = await API.delete(`/events/${id}`);
  return res.data;
};

// 📈 Organizer: Fetch own events
export const getOrganizerEvents = async () => {
  const res = await API.get("/organizer/events");
  return res.data;
};
