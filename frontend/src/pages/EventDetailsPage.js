// src/pages/EventDetailsPage.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventById } from "../services/eventService";
import SeatSelector from "../components/SeatSelector";
import Loader from "../components/Loader";

export default function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await getEventById(id);
        setEvent(data);
      } catch (error) {
        console.error("Error fetching event:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  // 🌀 Loading
  if (loading) return <Loader />;

  // ❌ Not found
  if (!event) {
    return (
      <p className="text-center mt-10 text-gray-600">
        Event not found.
      </p>
    );
  }

  // 🎫 Seat selection handler
  const handleSelectSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  // 💳 Checkout
  const handleCheckout = () => {
    // ✅ If event has NO seats → send dummy seat
    const seatsToSend =
      event.seats && event.seats.length > 0
        ? selectedSeats
        : [1]; // dummy seat to pass validation

    navigate(`/checkout/${event.id}`, {
      state: { selectedSeats: seatsToSend },
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Poster */}
      {event.poster && (
        <img
          src={event.poster}
          alt={event.title}
          className="w-full h-72 object-cover rounded-xl shadow"
        />
      )}

      {/* Event Info */}
      <h1 className="text-4xl font-bold mt-6">{event.title}</h1>

      <p className="text-gray-600 mt-3">{event.description}</p>

      <p className="mt-3 text-blue-700 font-semibold text-lg">
        Venue: {event.venue}
        <br />
        Date: {new Date(event.date).toLocaleString()}
        <br />
        Price: {event.price} ETB
      </p>

      {/* Seats */}
      {event.seats && event.seats.length > 0 && (
        <>
          <h2 className="mt-8 text-2xl font-semibold">Select Your Seats</h2>
          <SeatSelector
            seats={event.seats}
            selectedSeats={selectedSeats}
            onSelect={handleSelectSeat}
          />
        </>
      )}

      {/* Checkout Button */}
      <div className="mt-8">
        <button
          onClick={handleCheckout}
          disabled={
            event.seats &&
            event.seats.length > 0 &&
            selectedSeats.length === 0
          }
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium
                     hover:bg-blue-700 active:bg-blue-800 transition
                     disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {event.seats && event.seats.length > 0
            ? `Proceed to Checkout (${selectedSeats.length} seat${
                selectedSeats.length !== 1 ? "s" : ""
              })`
            : "Buy Ticket"}
        </button>
      </div>
    </div>
  );
}
