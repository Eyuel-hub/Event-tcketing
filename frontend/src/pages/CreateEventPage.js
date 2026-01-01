// src/pages/CreateEventPage.js
import React, { useState } from "react";
import { createEvent } from "../services/eventService";
import { useNavigate } from "react-router-dom";

export default function CreateEventPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    venue: "",
    date: "",
    price: "",
  });

  const [poster, setPoster] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!form.title || !form.date || !form.price || !form.venue) {
      setError("Please fill all required fields.");
      return;
    }

    try {
      const data = new FormData();
      Object.keys(form).forEach((key) => data.append(key, form[key]));
      if (poster) data.append("poster", poster);

      await createEvent(data);

      alert("Event created successfully!");
      navigate("/organizer");
    } catch (err) {
      console.error(err);
      setError("Failed to create event.");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-8 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-center">Create Event</h2>

      {error && (
        <div className="text-red-600 text-center mb-3 text-sm">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          placeholder="Event Title"
          className="input w-full border rounded p-2"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Event Description"
          className="input w-full border rounded p-2"
          onChange={handleChange}
        />

        <input
          name="venue"
          placeholder="Venue"
          className="input w-full border rounded p-2"
          onChange={handleChange}
        />

        <input
          type="datetime-local"
          name="date"
          className="input w-full border rounded p-2"
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Ticket Price (ETB)"
          className="input w-full border rounded p-2"
          onChange={handleChange}
        />

        {/* Poster Upload */}
        <div>
          <label className="font-medium">Event Poster:</label>
          <input
            type="file"
            accept="image/*"
            className="block mt-1"
            onChange={(e) => setPoster(e.target.files[0])}
          />
        </div>

        {/* Image Preview */}
        {poster && (
          <img
            src={URL.createObjectURL(poster)}
            alt="Poster Preview"
            className="w-full h-48 object-cover rounded mt-2"
          />
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Create Event
        </button>
      </form>
    </div>
  );
}
